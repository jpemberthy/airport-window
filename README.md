# Airport Window

A pixel-art window onto your airport. Real aircraft positions, local weather, changing light, and a little ambience for your desk or TV. Run it on your own computer or server.

Born at **[LoganWatch](https://loganwatch.com)** in Boston. This independent, self-hosted edition comes with Buenos Aires and Medellín ready to run, and a kit for making your own airport.

<table>
  <tr>
    <td width="50%"><a href="public/airports/aep/logan-framing/climb-night.webp"><img src="public/airports/aep/logan-framing/climb-night.webp" alt="A small jet climbs above Aeroparque and the illuminated Buenos Aires waterfront at night" width="100%"></a></td>
    <td width="50%"><a href="public/airports/mde/logan-framing/climb-day.webp"><img src="public/airports/mde/logan-framing/climb-day.webp" alt="A small jet climbs over José María Córdova's terminal and the green Rionegro hills in daylight" width="100%"></a></td>
  </tr>
  <tr>
    <td><strong>AEP · Buenos Aires</strong><br>River lights. One more departure.</td>
    <td><strong>MDE · Rionegro</strong><br>Green hills. Room to climb.</td>
  </tr>
</table>

**[Start with an agent](#start-with-your-agent)** · **[Explore the artwork lab](#the-artwork-lab)** · **[Run it yourself](#run-it-yourself)** · **[Make an airport](PORTING.md)**

## Start with your agent

Give your coding agent this repository and a destination. It needs access to files and a terminal on your computer. The included airports need no new artwork, API keys, or paid flight-data account.

**Copy this to run the default airport:**

```text
Set up https://github.com/jpemberthy/airport-window on my computer.

Airport: AEP / SABE — Aeroparque Jorge Newbery, Buenos Aires.

Read AGENTS.md and README.md first. Inspect for an existing installation;
reuse my intended copy or clone into a new folder. Keep the free defaults.
Use the included airport pack and artwork.

Start it locally, check /api/health, and inspect /api/traffic and /api/weather.
Tell me whether the feeds are fresh, stale, or unavailable. Open the app
in my browser and give me its URL and exact stop/restart commands.
If a prerequisite is missing, help me through it.

Keep my other projects and data intact. Don't publish it or enable paid services.
```

**Prefer Medellín?** Replace the airport line with `MDE / SKRG — José María Córdova, Rionegro, Colombia` and ask the agent to follow [the MDE run instructions](airports/mde/README.md). MDE needs its own database volume. AEP is Aeroparque, not Ezeiza; MDE is José María Córdova, not Olaya Herrera.

**Want your own airport? Copy this instead:**

```text
Use https://github.com/jpemberthy/airport-window to make a version for
[AIRPORT NAME, CITY, COUNTRY — or airport code].

Read AGENTS.md, PORTING.md, and docs/ARTWORK.md. Work in my own copy.
Check the included packs first. For a new airport, verify its identifiers,
coordinates, elevation, time zone, weather station, and live data coverage.
Create its pack and ten matching day/night illustrations. Follow
docs/SCENE-GEOMETRY.md and use the original Boston scenes as framing references.

Keep the free defaults and give this airport its own database.
Review all five phases in /airport-lab on phone and desktop, including
day, dusk, night, rain, fog, snow, and unavailable weather.
Check the real homepage and live feeds separately. Run the required checks.

Open the finished local app and tell me what works, what is missing,
and how to stop and restart it. If image generation is unavailable,
prepare the prompts and clearly identify the missing assets.
Don't alter my other projects or publish the app.
```

**For the agent reading this:** [AGENTS.md](AGENTS.md) is the operating guide. Finish with a working local URL, checked feeds, and a clear handoff. Use [PORTING.md](PORTING.md) for a new pack and [operations](docs/OPERATIONS.md) for hosting or optional services. An agent helps with setup; the computer or server must stay running afterward.

## Pick a window

| Airport                                     | Included                                                  | Start here                                       |
| ------------------------------------------- | --------------------------------------------------------- | ------------------------------------------------ |
| **AEP / SABE** · Buenos Aires               | Default pack · ten flight scenes · registered coastal map | [Local quickstart](#run-it-yourself)             |
| **MDE / SKRG** · Rionegro, serving Medellín | Ten flight scenes · registered inland map                 | [MDE guide](airports/mde/README.md)              |
| **BOS / KBOS** · Boston Logan               | Original reference pack · layered scenes · harbor map     | [Boston configuration](airports/boston/index.ts) |

Each airport has approach, landing, taxi, takeoff, and climb scenes with matching day/night artwork. The app adds lighting transitions and weather. These are illustrated moments; the separate registered airport map places moving aircraft over geographic features.

Select a pack in [`airport.config.ts`](airport.config.ts), then rebuild and restart. For example:

```ts
import { mde } from './airports/mde';
export default mde;
```

One installation serves one airport. Use a separate database/Compose project and a different port when running another alongside it. A new pack starts from [`airports/template`](airports/template/index.ts); airports covered by the existing data adapters need only configuration and artwork.

## The artwork lab

**Try every scene without waiting for a real flight.** `/airport-lab` is a development-only preview of the selected airport. Change the phase, light, and weather yourself.

<table>
  <tr>
    <td width="50%"><img src="public/airports/mde/logan-framing/taxi-day.webp" alt="MDE taxi scene in daylight: a jet follows the yellow centerline past the terminal" width="100%"></td>
    <td width="50%"><img src="public/airports/mde/logan-framing/taxi-night.webp" alt="The matching MDE taxi scene at night, with cyan and magenta aircraft and airport lights" width="100%"></td>
  </tr>
  <tr>
    <td><strong>Same taxiway, daylight.</strong></td>
    <td><strong>Same taxiway, after dark.</strong></td>
  </tr>
</table>

| Control     | Try                                         |
| ----------- | ------------------------------------------- |
| **Phase**   | Approach · landing · taxi · takeoff · climb |
| **Light**   | Day · dusk · night                          |
| **Weather** | Clear · rain · snow · fog · unavailable     |

**Ask your agent:**

```text
Start this airport's development server on a free local port and open
/airport-lab in my browser. Keep any existing live preview running.
Show me how to switch phases, lighting, and weather. Leave the lab
running for my review and give me its URL and stop command.
```

Or, with **Node 22 LTS (22.13+) or Node 24 LTS**, run from the repository:

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 3001
```

Open **[http://localhost:3001/airport-lab](http://localhost:3001/airport-lab)**. If that port is occupied, use another free port and the URL printed by the server. Stop development with **Ctrl+C**. Keep the selected pack on its own database; native development defaults to ignored `data/airport.sqlite`, configurable with `AIRPORT_DATABASE_PATH`.

The lab uses synthetic weather and makes no live-feed requests. Snow is useful for checking the renderer even where it would be unusual. The normal homepage uses live feeds; verify those separately. **The lab is unavailable in production**, including the standard Docker quickstart.

Use the lab to inspect aircraft size, wingtip crops, runway alignment, wheel contact, shadows, and dusk blending on phone and desktop. [Artwork workflow](docs/ARTWORK.md) · [Geometry checklist](docs/SCENE-GEOMETRY.md) · [LoganWatch framing and prompts](docs/LOGAN-FRAMING.md).

## Run it yourself

For the default AEP pack, install **Git** and **Docker with Compose v2.24 or newer**, start Docker, then:

```sh
git clone https://github.com/jpemberthy/airport-window.git
cd airport-window
docker compose up --build -d --wait
```

Open **[http://localhost:3000](http://localhost:3000)**. The first build can take a few minutes. Click **Play ambience** for sound. No `.env` or API keys are required.

If port 3000 is in use, run `AIRPORT_PORT=3002 docker compose up --build -d --wait` and open port 3002 instead. Use the same port setting on subsequent `up` commands. For MDE, follow [its selector, port, and volume instructions](airports/mde/README.md).

From the same repository folder:

```sh
docker compose stop      # stop; keep the container and saved data
docker compose start     # resume the same build
docker compose logs -f   # inspect logs; Ctrl+C exits the log view
```

SQLite lives in a persistent Docker volume; initialization and cleanup are automatic. Keep Docker and the host running. `docker compose down` also keeps saved data, but adding `--volumes` deletes it.

**Native production:** `npm ci`, `npm run build`, then `npm start`. Storage initializes automatically. For your own domain, HTTPS, backups, and hosting, follow [operations](docs/OPERATIONS.md).

### Watch the runway

![Aeroparque's registered airport map at night, with its runway and terminal beside the Río de la Plata](public/airports/aep/map/night.webp)

Enter **TV mode → Show airport map**, or open **[/?mode=tv&view=map](http://localhost:3000/?mode=tv&view=map)** on your instance. Fresh reported positions move over the registered illustration. When every reported aircraft is outside the runway view, a north-up inset shows their regional positions. The homepage also shows these positions and selectable aircraft details whenever there is fresh traffic but no identifiable flight phase. Ground reception can be sparse even when the wider region has traffic.

[How AEP's map was made](airports/aep/MAP.md) · [How MDE's map was made](airports/mde/MAP.md). Map geography © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).

## What powers the window

- **Positions:** ADSB.lol and adsb.fi. **Weather:** NOAA Aviation Weather Center METARs. Availability depends on receiver coverage and your host's access to providers.
- **Local light and sound:** daylight follows the airport's coordinates; synthesized ambience responds to the atmosphere and starts after a user gesture.
- **Nearby mode:** your approximate viewing point stays in your browser. Provider requests cover the airport's configured area, not your personal coordinates.
- **Flight moments:** phases are inferred from movement and approximate height above airport elevation. Displayed altitude remains the reported altitude. A nearby aircraft may serve another airport or be passing through.
- **Honest gaps:** stale or missing data is shown. Without paid enrichment, unknown flight routes stay absent.
- **Defaults:** English UI, feet/knots, and Fahrenheit. The art is illustrative and unsuitable for navigation.

### Optional flight details and tower radio

AEP and MDE start with both extras off. Live positions, weather, and ambience work independently.

- **[Flightradar24](https://fr24api.flightradar24.com/docs/getting-started)** can add matched flight numbers and origin/destination details. It requires your own API account, permissions, and budget; a consumer app subscription is separate.
- **[LiveATC](https://www.liveatc.net/hlisten.php?mount=kbos1_twr&icao=kbos)** supplies the Boston reference pack's tower stream. Another airport needs its own available, permitted feed. Radio is separate from generated ambience and can be quiet or unavailable.

<details>
<summary>Agent prompt for optional services</summary>

```text
Read AGENTS.md and docs/OPERATIONS.md. Check Flightradar24 flight details
and tower radio for my selected airport. Explain the required accounts,
permissions, costs, and radio source. Don't enable paid requests before
we agree on my budget. Use my airport's own permitted radio feed, or
leave radio off. Test configured features and report unavailable matches.
```

</details>

## Check your copy

For pack or application changes:

```sh
npm test
npm run lint
npm run typecheck
npm run check:pack
npm run build
```

`npm run check:pack -- --live` makes a small, keyless provider-coverage check. The test suite covers Boston, AEP, MDE, and a fictional airport at another elevation/time zone without live provider calls or paid credits. [Browser checks and recorded verification](docs/VERIFICATION.md) cover the scene, weather, map, and optional-control flows. Asset loading tests do not replace visual review in the lab and homepage.

Run `npm audit` for current dependency advisories before exposing your instance to the internet. [Recorded audit results](docs/VERIFICATION.md#dependency-audit-limitation).

## From a window in Boston

I live next to Logan and hear planes every day, so I figured I might as well know who's making the noise. [That became LoganWatch](https://x.com/jpemberthy/status/2115145924880068690). This kit grew out of that project so you can try the same idea at your own airport. Same curiosity, different runway.

I plan to keep tinkering with [loganwatch.com](https://loganwatch.com) as time allows. **Airport Window is an independent, unmaintained source snapshot.** The repository is archived; clones and independent forks still work. No support, issue triage, pull-request reviews, or future updates are promised. You own your installation, maintenance, provider accounts, and costs. Changes to LoganWatch do not automatically reach this copy.

Original code and authored artwork are offered under [MIT](LICENSE). Third-party geography and dependency terms remain separate: [licenses and attribution](THIRD_PARTY_NOTICES.md). This kit uses none of LoganWatch's deployment, databases, or credentials.

Created by [Juan Pemberthy](https://juan.pemberthy.com), from [LoganWatch](https://loganwatch.com).

_For enjoyment, not navigation._
