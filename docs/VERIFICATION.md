# Release verification

The initial v1.0 handoff was checked on November 17, 2026; the AEP map and MDE revisions were checked on November 18. These checks describe the snapshots, not a commitment to maintain them or a guarantee of future feed coverage.

## v1.4.0 source checks — December 2, 2026

Two reads of the running apps’ free traffic feeds at 15:26:17 and 15:26:55 UTC returned fresh ADSB.lol positions. Each app reported the expected ICAO code from `/api/health` and fresh weather from its own station.

| Airport | Aircraft within 20 NM, first → second read | Aircraft with newer, changed positions | Closest in the second read |
| --- | --- | --- | --- |
| AEP / SABE | 11 → 12 | 9 | 0.2 NM |
| MDE / SKRG | 3 → 3 | 2 | 10.4 NM |

The MDE search area includes Olaya Herrera and overflying traffic. The regional feed can be active while the close-up runway map is quiet.

A clean install on Node 22.23.5 passed 333 unit tests, lint and TypeScript checks. Each airport passed its 13-asset pack check, production build and 13 applicable Playwright scenarios. Both skipped the scenario for airports without a registered map. The browser tests use fixtures. All twenty selected scene files matched the SHA-256 hashes in the [artwork manifest](artwork/logan-framing-prompts.json).

## Local LoganWatch framing revision — November 21, 2026

- Added **20 opaque 1672×941 WebPs** in `public/airports/{aep,mde}/logan-framing/`, selected by their packs. Each phase uses its original Boston illustration as a camera, scale and pixel-style reference while retaining the local landscape. Climb aircraft now occupy approximately 30% of the source width, versus approximately 43–45% previously. All earlier artwork is preserved.
- The [design notes](LOGAN-FRAMING.md) and [exact prompt manifest](artwork/logan-framing-prompts.json) record the built-in image-generation workflow, reference roles, taxi centerline corrections and source/delivery hashes. All source images and matching night companions were visually reviewed for heading, ground contact, shadows and dry pavement.
- Classic images now honor the renderer's focal-point property. Phone controls moved to the quiet bottom foreground so they do not cover the approach tail or climb cockpit. A 30% horizontal approach focal point retains MDE's left wingtip. Final phone captures of every phase were reviewed, alongside desktop, dusk, night and weather captures. AEP's development artwork lab was also manually inspected through its phase, light and weather controls.
- **333 tests across 40 files**, lint, TypeScript and both selected-pack asset checks passed. Both Docker production builds (`npm run build`) passed and restarted healthy on their existing separate volumes. After the last phone crop adjustment, lint and both phone all-phase/day/dusk/night browser scenarios passed again.
- **13 Playwright scenarios passed for each airport**, with one inapplicable mapless-only scenario skipped per airport. These cover every phase at 390px/1440px by day/dusk/night, rain/fog/snow, unavailable feeds, labels, local time, globe, nearby controls, ambience, maps and production boundaries. Two AEP map timeouts in the first run did not recur in the complete rerun. Browser fixtures are synthetic and do not establish live coverage.
- A separate live spot check at **19:48 UTC** returned fresh traffic and weather for both airports: five nearby aircraft at AEP and three around MDE. Both `/api/health` responses identified the expected airport; all twenty served image hashes matched the manifest. Counts change with traffic and reception, and the MDE radius includes EOH and passing aircraft.
- The root selector remains AEP. MDE is built from an ignored isolated copy under `.context/logan-framing/mde-source`. The original LoganWatch working tree remains clean and all **266 tracked-file hashes** match the baseline. These checks preceded the v1.4.0 release preparation.

## Local MDE neon artwork revision — November 19, 2026

- Added ten opaque 1672×941 WebPs in `public/airports/mde/neon/`, selected by the MDE pack. All pre-existing artwork is preserved. All five phases now use the same side-on geometry and LoganWatch's cyan/magenta/indigo pixel-art treatment; climb no longer combines conflicting runway/aircraft perspectives. Taxi uses a yellow-marked taxiway. The registered map and shared renderer/provider code are unchanged.
- The [prompt manifest](artwork/mde-neon-prompts.json) records the exact built-in image-generation prompts, input roles, source dimensions and delivered hashes. LoganWatch's actual climb day asset was fetched and matched the bundled Boston reference by SHA-256. Night style used the bundled Boston reference and the accepted MDE night palette.
- Manually inspected source geometry and browser captures of all phases, including day/night and dusk blending. A phone capture exposed an Outbound badge overlapping the climb cockpit; the climb pair was resized/repositioned and the final phone/desktop captures reviewed again.
- **333 tests across 40 files**, lint, typecheck and MDE asset validation passed. The Docker production build (`npm run build`) passed. **13 browser scenarios passed**, with one inapplicable mapless-only case skipped, covering day/dusk/night at 390px/1440px, adverse weather, unavailable feeds, audio and registered maps. Both all-phase browser scenarios were repeated successfully after the final climb framing correction. Browser flight/weather fixtures are synthetic.
- Rebuilt `airport-window-mde` on localhost port 4318 from an isolated copy, keeping the source selector on AEP and preserving `airport-window-mde_airport-data`. Health reports SKRG; all ten served asset hashes match the selected files. AEP's existing container remains healthy. Live traffic was fresh; SKRG weather remained stale at the spot check.
- The original Logan workspace's HEAD, clean Git status and all **266 tracked-file hashes** remain unchanged. Pre-existing local edits in Airport Window were preserved. This revision is local; nothing was published upstream or deployed publicly.

## Local scene-alignment revision — November 18, 2026

- Replaced the AEP and MDE approach, landing and takeoff day/night pairs: **12 WebPs**, all 1672×941. The new scenes use a side-on runway view with the aircraft traveling along its axis. Landing establishes the pavement/contact geometry; approach and takeoff derive from that same camera. Replacement night pavement stays dry and matte. Taxi, climb and registered maps are unchanged.
- [Exact prompts, input roles, source dimensions and delivered hashes](artwork/scene-alignment-prompts.json) accompany the [geometry review workflow](SCENE-GEOMETRY.md). Original images remain in Git history. No shared application code, airport configuration, dependencies or provider behavior changed.
- Manually reviewed the twelve source images and 50% day/night blends for aircraft/runway alignment, contact, shadows and contour drift. Reviewed app screenshots on phone and desktop, including darkness and weather overlays. Earlier release checks did not catch the painted aircraft/runway perspective issue; the added geometry checklist addresses that gap. Automated image loading and map registration are not proofs of physical plausibility.
- **333 unit/integration tests across 40 files**, lint and typecheck passed. Both selected-pack asset checks, both Docker production builds, and the AEP native production build passed.
- **13 Playwright scenarios passed for each airport** (26 total); each run skipped its inapplicable mapless-only scenario. Checks include every phase in daylight, dusk and darkness at 390px/1440px, rain/fog/snow, unavailable feeds, optional controls, local time, globe, ambience and existing map behavior. These are synthetic fixtures.
- Rebuilt the existing AEP and MDE local containers with their separate SQLite volumes preserved. HTTP downloads of all twelve served assets match their local SHA-256 hashes. Both containers are healthy for the expected airport, and the source selector was restored to AEP.
- The original LoganWatch HEAD, branch, Git status and all **266 tracked-file hashes** remain unchanged. This is a local revision; no new public release was published as part of the correction.

## v1.3 MDE map — November 18, 2026

- MDE now includes a registered day/night airport map, with runway 01/19, the curved terminal, aprons and 101 taxiway/taxilane polylines. The [map walkthrough](../airports/mde/MAP.md) records sources, exact image prompts, licensing and reproduction steps. The editable OSM source, SVG scaffold and authoring script are included.
- **No shared runtime changes** from v1.2.0: `app/`, `components/`, `lib/`, `db/` and `scripts/` remain identical. MDE's `map` configuration enables the existing renderer and controls. AEP remains the committed default; the running MDE container is built separately.
- **333 unit/integration tests across 40 files** passed, plus lint, typecheck and asset validation. AEP and MDE share the registered-map test suite, covering non-folding meshes, runway alignment, geographic round trips, source taxiway agreement within 0.01 image pixels, high-elevation surface matching and outside/stale traffic. These numerical checks are distinct from visual artwork alignment.
- The geographic runway and taxiway paths were overlaid on the day painting for visual review. Both delivered WebPs are 1672×941. Day/night, phone/desktop and adverse-weather screenshots were reviewed. The pack's map/scaffold generator reproduces its outputs byte-for-byte after formatting.
- **13 MDE Playwright scenarios passed**, with the mapless-only scenario skipped. Map cases cover 320px, 390px and 1440px in day/night, rain, fog and snow, along with direct-map links and missing-map-art fallback. The flight scenes, clock, globe, ambience, unavailable feeds and production endpoint checks still pass.
- MDE's Docker production build starts healthy on its existing volume; no database reset or paid requests were needed. AEP's native standalone production build and selected-pack asset check passed after restoring the default selector.
- A live browser check opened map mode with fresh traffic and SKRG weather and no browser errors. That snapshot had five aircraft outside the visible airport area and none in view; synthetic browser fixtures separately verify drawing an aircraft on the map. Sparse ground reception is a coverage limitation, not evidence that the airport is empty.
- AEP's separate local container remains healthy. The original LoganWatch HEAD, branch, Git status and all 266 tracked-file hashes remain unchanged. Dependency versions are unchanged; the audit limitation below records the earlier check.

## v1.2 MDE portability check — November 18, 2026

- Added **MDE / SKRG**, José María Córdova in Rionegro serving Medellín, with a 7,024 ft airport elevation, `America/Bogota` time zone, verified airport metadata and ten original day/night illustrations. [Pack, sources and run instructions](../airports/mde/README.md); [full artwork prompts](../airports/mde/ARTWORK.md).
- **No shared runtime-core files changed from v1.1.0:** `app/`, `components/`, `lib/`, `db/` and `scripts/` remain identical. Selecting the new pack in `airport.config.ts` was sufficient to build and run MDE. The committed selector remains AEP; MDE has its own built image, port and SQLite volume.
- **328 unit/integration tests across 40 files** passed. Pack checks now exercise Boston, AEP, MDE and the synthetic highland airport. They verify provider coordinates, weather filtering, height-relative flight phases, local daylight/time, route matching, globe identity and optional capabilities. MDE additionally checks Colombia's UTC−5 clock in January and July and rejects EOH/SKMD routes as MDE routes.
- Lint, TypeScript and selected-pack asset validation passed. MDE's Docker production build and AEP's native standalone production build passed. All ten MDE WebPs are 1672×941; their day/night pairs and phone/desktop screenshots were visually reviewed.
- MDE: **9 Playwright scenarios passed**, with the five map-only scenarios deliberately skipped. All five phases were checked by day, dusk and night at 390px and 1440px, plus rain/fog/snow, nearby controls, ambience, unavailable feeds, labels, clock, globe and production-only boundaries. An explicit map URL falls back to flight scenes when the pack has no map. Image checks wait for the selected lighting and image decoding before capture.
- AEP: **13 Playwright scenarios passed**, with the mapless-only scenario skipped. Its scenes, registered map, optional controls and direct-map links still work. Both AEP and MDE containers run independently and report their own airport from `/api/health`.
- A fresh MDE installation started without `.env` or provider credentials. Its database retained a verification row across restart; expired-payload cleanup passed and test rows were removed. No paid route credits were used. The MDE and AEP volume names differ.
- Live checks returned nearby aircraft from both free position providers and an SKRG METAR. The MDE production container returned fresh traffic and weather, and the live browser rendered three inferred flight moments without browser errors at the review snapshot. Live screenshots were checked at 1440px, 390px and 320px. Counts change with traffic and reception.
- MDE intentionally has **no registered map or tower feed**; paid routes remain off. The 20 NM geographic feed includes EOH and passing traffic. Height above airport elevation is not terrain clearance. Synthetic browser fixtures do not establish live coverage, and snow is a renderer stress test.
- The original LoganWatch workspace's HEAD, branch, status and all 266 tracked-file hashes remain unchanged. This revision changes release-version metadata only in the lockfile; dependency versions and the earlier audit limitation below are unchanged.

## v1.1 AEP map revision — November 18, 2026

- 323 unit/integration tests across 40 files, including physical runway registration, non-folding mesh, geographic round trips, taxiway agreement with the bundled OSM source, outside/stale traffic, and surface alignment at 18 ft and 8,500 ft airport elevation. Boston regressions and the mapless synthetic third airport still pass.
- Lint, TypeScript, asset validation and standalone production build passed; the Docker image was rebuilt and started healthy on the existing AEP database volume.
- 12 Playwright scenarios passed. Map views were checked at 320px, 390px and 1440px in day/night, rain, fog and snow. Tests include navigation-control bounds, direct map-link behavior, unavailable-artwork fallback, and the existing flight-scene/optional-audio/feed checks.
- Source runway and taxiway lines were overlaid on the day painting for visual alignment review. Day/night map screenshots were reviewed alongside the phone crops. Both map assets are 1672×941.
- The map source, image-generation prompts, assets and reproduction instructions are in [the AEP map walkthrough](../airports/aep/MAP.md). The original LoganWatch workspace remains unchanged.

The dependency-audit statement below records the November 17 check; this map revision changes no dependency versions.

## Initial v1.0 automated checks

- 318 unit/integration tests across 39 files: Boston regression behavior, AEP configuration, and a fictional high-altitude airport in Asia/Tokyo.
- TypeScript typecheck and lint.
- Selected-pack asset validation and standalone production builds for AEP, Boston and the fictional third pack, changing only `airport.config.ts` between builds. AEP is the shipped default.
- Docker image built from the lockfile and a new Compose volume with no `.env`, account configuration or paid credentials.
- Container database health, migration initialization, persisted data across restart, and scheduled expired-payload cleanup.
- Seven Playwright browser scenarios against the production container: all five phases by day/night at 390px and 1440px; rain/fog/snow at both sizes; optional map/radio omission; user-started ambience; nearby controls; unavailable feeds; and development/operations endpoint boundaries. Images were checked after settling animation, with no horizontal overflow or browser exceptions in the phase runs.

Automated checks use local fixtures, including synthetic flights and representative archived public METAR observations. The source release contains no captured production database or personal viewing coordinates. Tests make no paid provider requests.

## Repeat the browser check

```sh
AIRPORT_PORT=4317 docker compose -p airport-window-check up --build -d --wait
npx playwright install chromium
npm run test:browser
```

Alternatively set `AIRPORT_BROWSER_PATH` to a local Chromium/Chrome executable. `AIRPORT_TEST_URL` overrides the default `http://127.0.0.1:4317`. Screenshots and failure traces go in ignored `.context/`. The browser suite reads `airport.config.ts`; the running server must have been built with the same selected pack. It uses synthetic responses and does not establish real provider coverage. The day/night fixture times work for AEP and MDE; dusk is calculated from the selected airport's sunset. Adapt day/night times for other time zones.

For MDE, select it and follow its [run instructions](../airports/mde/README.md), then run `AIRPORT_TEST_URL=http://127.0.0.1:4318 npm run test:browser`. Keep the selector on MDE until the test completes; afterward it can be returned to AEP without changing the already-built MDE container.

## Live spot check

Both ADSB.lol and adsb.fi returned aircraft around AEP, and NOAA returned a SABE report. Providers were checked from the development host; container endpoints were also inspected. Recheck from the eventual deployment network and over time. Low-level coverage, tower availability and exact route coverage are not guaranteed.

## Dependency audit limitation

On December 2, 2026, the v1.4.0 lockfile updated the transitive Terser dependency to 5.51.4. A fresh install and a full `npm audit` reported zero known advisories. Rerun the audit when installing a copy.

For the November 17, 2026 check, dependencies were upgraded, including React, Vinext, Vite and the test tooling. The inherited critical advisories were removed. At that time, `npm audit` reported **11 high-severity dependency entries arising from one underlying advisory**, [GHSA-fc5q-39xc-vjpf / CVE-2026-112366](https://github.com/advisories/GHSA-fc5q-39xc-vjpf), in `picomatch` and its dependent packages. The advisory listed no patched version at the November check.

The issue involves malicious glob patterns causing excessive regular-expression work. Airport Window has no user-facing glob-pattern input; this is not a full security audit or proof that every framework path is unaffected. Keep development tools private, do not build untrusted airport-pack code, and revisit the dependency when a fix is available. A compatible `fflate` patch is pinned through the package override. No audit results are suppressed, and this snapshot is not represented as vulnerability-free.

## Separation from LoganWatch

Release work occurred in an independent repository. The original workspace's HEAD, branch, Git status and SHA-256 hashes of all 266 tracked files were compared with the initial baseline and remained unchanged. Production hosting, DNS, databases and credentials were not used or modified.
