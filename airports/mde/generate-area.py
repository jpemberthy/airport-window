"""Render the two MDE area maps offline after caching the public source GeoTIFFs."""
import json
import math
import subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
import rasterio
from affine import Affine
from PIL import Image
from rasterio.enums import Resampling
from rasterio.warp import reproject
from scipy.ndimage import gaussian_filter

pack = Path(__file__).resolve().parent
root = pack.parents[1]
settings = json.loads((pack / 'map-geography.json').read_text())
projection = settings['projection']
area = settings['overview']
origin = settings['origin']
pixels = 2688
cache = root / '.context' / 'mde-terrain-sources'
cache.mkdir(parents=True, exist_ok=True)

# Map from landscape texture pixels to longitude/latitude, using the inverse
# of the airport illustration's ground projection. Both frames have one origin.
east_scale = 111320 * math.cos(math.radians(settings['referenceLatitude']))
ground_to_art = (Affine.scale(projection['scale']) *
                 Affine(projection['a'], projection['b'], 0, projection['c'], projection['d'], 0))
texture_to_geo = (Affine.translation(origin['lon'], origin['lat']) *
                  Affine.scale(1 / east_scale, 1 / 111320) * ~ground_to_art *
                  Affine.translation(-area['width'] / 2, -area['height'] / 2) *
                  Affine.scale(area['width'] / pixels, area['height'] / pixels))
corners = [texture_to_geo * (x, y) for x in (0, pixels) for y in (0, pixels)]


def source_tiles(step):
    west, south = np.min(corners, axis=0)
    east, north = np.max(corners, axis=0)
    for lat in range(math.floor(south / step) * step, math.ceil(north / step) * step, step):
        for lon in range(math.floor(west / step) * step, math.ceil(east / step) * step, step):
            if step == 1:
                tile = f'Copernicus_DSM_COG_30_N{lat:02d}_00_W{-lon:03d}_00_DEM'
                yield f'https://copernicus-dem-90m.s3.eu-central-1.amazonaws.com/{tile}/{tile}.tif'
            else:
                tile = f'ESA_WorldCover_10m_2021_v200_N{lat:02d}W{-lon:03d}_Map.tif'
                yield f'https://esa-worldcover.s3.eu-central-1.amazonaws.com/v200/2021/map/{tile}'


def download(url):
    dest = cache / url.split('/')[-1]
    if not dest.exists():
        partial = dest.with_suffix('.partial')
        subprocess.run(['curl', '-fsSL', '--retry', '3', '--max-time', '180',
                        '-o', str(partial), url], check=True)
        partial.replace(dest)
    return dest


def mosaic(step):
    elevation = step == 1
    dtype = 'float32' if elevation else 'uint8'
    missing = -9999 if elevation else 0
    out = np.full((pixels, pixels), missing, dtype=dtype)
    with ThreadPoolExecutor(max_workers=4) as workers:
        for path in workers.map(download, source_tiles(step)):
            with rasterio.open(path) as src:
                # Use the public land-cover overviews at the scale of the output.
                factor = 1 if elevation else 8
                band = src.read(1, out_shape=(src.height // factor, src.width // factor))
                transform = src.transform * Affine.scale(src.width / band.shape[1], src.height / band.shape[0])
                reproject(band, out, src_transform=transform, src_crs=src.crs, src_nodata=src.nodata,
                          dst_transform=texture_to_geo, dst_crs='EPSG:4326', dst_nodata=missing,
                          init_dest_nodata=False, resampling=Resampling.bilinear if elevation else Resampling.nearest)
    if np.any(out == missing):
        raise ValueError('Source mosaic has a gap inside the map')
    return out


dem = mosaic(1)
land = mosaic(3)
# Hillshading from upper left. Quantized light gives the relief stepped contours
# like the existing artwork. Built-up areas and reservoirs follow WorldCover.
dy, dx = np.gradient(gaussian_filter(dem, .9))
light = np.clip((dx + dy * .65) / 82, -.55, .55)
light = np.round(light * 24) / 24
palette = {
    10: (73, 114, 76), 20: (105, 138, 87), 30: (133, 151, 95),
    40: (166, 155, 106), 50: (191, 168, 142), 60: (161, 145, 120),
    70: (213, 219, 210), 80: (75, 136, 150), 90: (93, 146, 126),
    95: (81, 128, 110), 100: (151, 144, 115),
}
colors = np.zeros((101, 3), dtype=np.float32)
for code, color in palette.items():
    colors[code] = color
if not set(np.unique(land)).issubset(palette):
    raise ValueError('Unknown land-cover class')
day = colors[land] * (1 + light[:, :, None])
night = day * np.array([.23, .32, .48]) + [3, 6, 17]
# City lights follow the observed built-up mask, without inventing flight targets.
urban = (land == 50).astype('float32')
lights = (.45 * gaussian_filter(urban, 2.5) + .55 * urban) * (1 + .3 * light)
night += lights[:, :, None] * [102, 67, 29]
for name, rgb in [('day', day), ('night', night)]:
    dest = root / 'public' / area[name].lstrip('/')
    Image.fromarray(np.uint8(np.clip(rgb, 0, 255))).save(dest, quality=87, method=6)
    print(dest, flush=True)
