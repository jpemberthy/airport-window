# MDE artwork

The active November 21, 2026 set contains ten Rionegro flight scenes in `public/airports/mde/logan-framing/`. It matches the original LoganWatch's aircraft proportions, phase-specific camera angles and pixel style. Each opaque WebP is 1672×941, generated with the built-in image tool. See [framing notes](../../docs/LOGAN-FRAMING.md) and [exact prompts and hashes](../../docs/artwork/logan-framing-prompts.json). No application API key or runtime image generation is involved.

## Previous November 19 neon set

The following description and reproduction instructions preserve the earlier side-profile revision in `public/airports/mde/neon/`; these files are no longer selected.

The five phases share a side-on camera and a left-to-right aircraft heading along horizontal pavement. Approach has extended gear clear of the runway; landing has main-wheel contact; takeoff has positive pitch and detached wheels; climb has retracted gear at greater height. Taxi is level on a yellow-marked taxiway. The aircraft, buildings and scenery use stepped pixel contours, cyan/magenta accents and deep indigo night shadows, with LoganWatch's `public/art/climb-day.webp` and `public/art/departure-arcade.webp` as direct style references. MDE retains its own inland Andean setting.

The previous climb composition combined a runway receding to the right with an aircraft yawed toward the viewer. The initial alignment revision had corrected only approach, landing and takeoff. This revision covers all five phases and both lighting states. Geometry and painted flight state are illustrative; they do not reconstruct the featured live aircraft's attitude or itinerary.

The terminal, hills and rural buildings are imagined airport-inspired scenery, not measured geometry. No aerial photograph or map was used. Original artwork is offered under the root MIT terms to the extent rights are held.

## Files and provenance

The November 19 pack selected `public/airports/mde/neon/<phase>-day.webp` and `<phase>-night.webp` for each phase. These and the earlier files in `public/airports/mde/` remain intact and unselected. The registered map is unchanged.

[Exact prompts, input roles, source dimensions and delivered SHA-256 hashes](../../docs/artwork/mde-neon-prompts.json) record the November 19 set. The source PNGs are kept locally in `.context/mde-climb-fix/neon/`. Delivery uses `cwebp -q 90 -resize 1672 941`; generated widths varied slightly, so the explicit resize normalizes the pairs. Each night image was edited from its own day image, using the accepted climb night as the shared palette reference.

## Historical generation prompts

The November 18 [alignment prompts](../../docs/artwork/scene-alignment-prompts.json) and the original prompts below are retained as provenance for the unselected earlier images. They do not describe the active neon set.

### Approach — day

Use case: stylized-concept. Create ONE original edge-to-edge 1672×941 landscape pixel-art illustration for an ambient flight-watching app. Scene: José María Córdova airport (MDE / SKRG) on the high green Rionegro plateau outside Medellín, Colombia. Lush rolling Andean hills and distant layered mountain ridges, patchwork green fields, low red-tile rural buildings, a broad runway, a low modern terminal with a gently curved roof and slim control tower. This is an imagined airport-inspired scene, not a map. No coastal water, no river beside the runway, no dense Medellín downtown skyline: the airport is on the plateau outside the city. Phase APPROACH: one generic unbranded white twin-engine passenger jet with cyan/purple accents, gear down, descending toward the runway, three-quarter view, aircraft in the upper-middle/right half fully inside the frame. Refined detailed 1990s pixel-art aesthetic with crisp pixel clusters and cinematic depth, lush greens, restrained cyan, indigo and warm apricot palette. Bright clear daytime, dry pavement, no weather baked into the image, clear empty sky. Lower-left third dark shaded grass and uncluttered for white flight information. Aircraft and important airport features should remain recognizable when cropped on a phone. No letters, words, logos, watermark, interface, border, stars, sun, moon, rain, fog or clouds. Deliver one image, not a grid.

### landing-day

Use case: stylized-concept. Input image is the MDE APPROACH image, used ONLY as a style, aircraft identity and setting reference. Create ONE new original 1672×941 landscape pixel-art flight-phase illustration in the same series. Scene is José María Córdova airport on the high green Rionegro plateau outside Medellín, Colombia, an imagined composition rather than a map. LANDING: runway-level three-quarter view of the same generic passenger jet with its main wheels just contacting the runway, nose slightly raised, a tiny puff of tire smoke. The airplane is centered in the upper-middle/right part, fully visible, with the terminal and mountain hills behind. Match the reference’s crisp refined 1990s pixel-art treatment, white/cyan/purple unbranded twin-engine jet, lush green fields, cyan/indigo accents and warm highlights. Bright clear daytime. Leave the lower-left third dark and quiet for white flight details; keep the aircraft recognizable under phone cropping. NO sea, coastal river, dense downtown skyline, baked-in clouds, sun, moon, rain, fog, stars, words, letters, airline logos, watermark, interface or border. ONE edge-to-edge image, no grid.

### taxi-day

Use case: stylized-concept. Input image is the MDE APPROACH image, used ONLY as a style, aircraft identity and setting reference. Create ONE new original 1672×941 landscape pixel-art flight-phase illustration in the same series. Scene is José María Córdova airport on the high green Rionegro plateau outside Medellín, Colombia, an imagined composition rather than a map. TAXI: the same generic passenger jet slowly taxiing, all wheels on the apron and fuselage level, seen in side/three-quarter view. The airplane is centered in the upper-middle/right half, fully visible; the low curved-roof terminal and slim tower are behind it, with lush plateau hills beyond. Match the reference’s crisp refined 1990s pixel-art treatment, white/cyan/purple unbranded twin-engine jet, lush green fields, cyan/indigo accents and warm highlights. Bright clear daytime. Leave the lower-left third dark and quiet for white flight details; keep the aircraft recognizable under phone cropping. NO sea, coastal river, dense downtown skyline, baked-in clouds, sun, moon, rain, fog, stars, words, letters, airline logos, watermark, interface or border. ONE edge-to-edge image, no grid.

### takeoff-day

Use case: stylized-concept. Input image is the MDE APPROACH image, used ONLY as a style, aircraft identity and setting reference. Create ONE new original 1672×941 landscape pixel-art flight-phase illustration in the same series. Scene is José María Córdova airport on the high green Rionegro plateau outside Medellín, Colombia, an imagined composition rather than a map. TAKEOFF: the same generic passenger jet lifting just above the runway, nose raised around 12 degrees, main gear still extended, all wheels clear of the pavement. The airplane is centered in the upper-middle/right part, fully visible. Low airport terminal, slim tower and green mountain hills in the background. Match the reference’s crisp refined 1990s pixel-art treatment, white/cyan/purple unbranded twin-engine jet, lush green fields, cyan/indigo accents and warm highlights. Bright clear daytime. Leave the lower-left third dark and quiet for white flight details; keep the aircraft recognizable under phone cropping. NO sea, coastal river, dense downtown skyline, baked-in clouds, sun, moon, rain, fog, stars, words, letters, airline logos, watermark, interface or border. ONE edge-to-edge image, no grid.

### climb-day

Use case: stylized-concept. Input image is the MDE APPROACH image, used ONLY as a style, aircraft identity and setting reference. Create ONE new original 1672×941 landscape pixel-art flight-phase illustration in the same series. Scene is José María Córdova airport on the high green Rionegro plateau outside Medellín, Colombia, an imagined composition rather than a map. CLIMB: elevated three-quarter view of the same generic passenger jet climbing over the green Rionegro plateau, nose gently raised and landing gear fully retracted. The airplane is prominent in the upper-middle/right half, fully visible. Below, the airport runway, low curved-roof terminal and slim tower are seen among lush patchwork fields, red-tile rural buildings and layered Andean hills. Match the reference’s crisp refined 1990s pixel-art treatment, white/cyan/purple unbranded twin-engine jet, lush green fields, cyan/indigo accents and warm highlights. Bright clear daytime. Leave the lower-left third dark and quiet for white flight details; keep the aircraft recognizable under phone cropping. NO sea, coastal river, dense downtown skyline, baked-in clouds, sun, moon, rain, fog, stars, words, letters, airline logos, watermark, interface or border. ONE edge-to-edge image, no grid.

### Each phase — night

Use its corresponding generated day image as the edit target. For landing, taxi, takeoff and climb, replace `approach-day` below with that phase’s `-day` name; all other wording is unchanged.

Use case: lighting-weather. Edit target: the supplied MDE approach-day illustration. Create its NIGHT companion for a pixel-aligned day/night crossfade. Change ONLY illumination and color grading to deep indigo night, warm terminal windows, amber runway lamps and restrained cyan reflected light on the aircraft. Preserve EXACT 1672×941 frame, camera, aircraft pose and silhouette, aircraft position, every building, tree, mountain, field, runway and all geometry. Do not move, add, crop, remove or redraw objects. Retain crisp pixel-art texture; lower-left stays dark for white UI. Clear dark empty sky with NO added moon, stars, clouds, fog, rain, text, logos or interface.

## Reproduce and review

1. Follow the current prompt manifest's input roles. Establish the camera/geometry blueprint from the corrected takeoff, apply the actual LoganWatch style references to climb, then derive landing and the remaining day phases using the same camera and pixel treatment.
2. Derive each night image from its own day PNG; use the accepted climb night only for lighting and palette. Keep silhouettes, contact/clearance, pavement edges and scenery aligned.
3. Preserve the PNGs and convert to the `neon/` delivery paths using `cwebp -q 90 -resize 1672 941`. Check actual dimensions and hashes, not just filenames.
4. Select MDE in an isolated build copy. Review every phase on phone and desktop in day, dusk and night, including rain, fog, snow and unavailable weather. The existing browser suite uses synthetic fixtures and does not establish live coverage.
5. Follow [scene geometry review](../../docs/SCENE-GEOMETRY.md): inspect heading versus runway, contact shadows, gear state, day/night contours and crops. Keep pavement dry and skies free of baked-in weather. Snow is a renderer stress test, not a claim about Rionegro weather.

MDE also includes a separate [registered airport map](MAP.md), with its own source geometry, calibration and two map illustrations. These ten flight scenes make no geographic-registration claim.
