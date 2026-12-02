# Make the aircraft follow the runway

Classic flight scenes are complete illustrations: the aircraft is painted into the WebP. The application selects a phase and crossfades its day/night pair; it does not rotate or move that aircraft to match live flight data. A plausible composition must therefore be built into the artwork. Map registration tests do not check it.

The active November 21 AEP/MDE scenes use [LoganWatch's phase-specific camera and scale](LOGAN-FRAMING.md), including three-quarter views. The fixed side-profile construction below documents the earlier alignment revision and remains an option for new packs. The geometry and day/night review checklist applies to both approaches.

## Start with one camera

For a new airport, establish a daytime landing scene first. It makes wheel contact, runway direction and scale easy to judge. A useful construction is a runway-side spotter view: the camera looks perpendicular across the runway, the runway extends horizontally, and the aircraft appears in side profile traveling along it. Keep the local landscape and terminal behind the pavement and quiet space behind the app's flight information.

An oblique view can work too, but the aircraft's horizontal direction must share the runway's perspective. Asking separately for a "three-quarter jet" and a "runway" is insufficient. Nose-up pitch is not the same as horizontal heading: do not compare the fuselage's screen slope alone with a painted centerline.

Once landing works, use that exact image as the edit target for approach and takeoff. Keep the camera, runway, terminal and scale fixed. Change the aircraft's height, pitch, gear/contact state and appropriate shadow; remove touchdown smoke from airborne phases. Then derive each night image from its approved day image, changing illumination only.

The MDE/AEP alignment revision uses this construction. Its exact prompts and input roles are recorded in [scene-alignment-prompts.json](artwork/scene-alignment-prompts.json). That first revision covered approach, landing and takeoff only. MDE's subsequent [neon revision](artwork/mde-neon-prompts.json) covers all five day/night pairs, preserving the corrected departure direction and matching LoganWatch's pixel-art style. Its original oblique climb scene had retained conflicting aircraft/runway directions. Climb now continues the side-on camera with greater altitude and retracted gear; taxi uses a level aircraft on yellow-marked pavement. Review every phase explicitly rather than assuming a correction to takeoff also fixes climb. The files stay inside their existing airport packs; no renderer or provider changes are required.

## Review before accepting

| Phase    | What to inspect                                                                                                                                                                        |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Approach | A believable path along the runway or its extension, gear down, wheels clear of pavement. A descending aircraft need not point nose-down.                                              |
| Landing  | Main wheels contact the same pavement plane, a modest nose-up attitude, nose wheel still above pavement at touchdown, coherent contact shadow and heading along the runway.            |
| Taxi     | All wheels on the pavement, approximately level fuselage, nose wheel following the local taxiway direction. Turning on a taxiway is different from runway alignment.                   |
| Takeoff  | Flight path follows the runway, positive pitch, main wheels just clear of the surface, gear still extended, shadow beneath the departure path rather than attached to airborne wheels. |
| Climb    | Gear retracted and a plausible climb attitude. Avoid an unexplained reversal of direction when presenting a continuous departure sequence.                                             |

Check day/night silhouettes and runway edges at full size and at a 50% blend. Reject double outlines, shifted wheels or buildings, and geometry changes disguised by darkness. Keep night pavement dry and matte; lighting edits should not paint in puddles or long wet reflections that remain when the weather is clear.

Inspect the actual app on phone and desktop, including dusk, rain, fog, snow and unavailable weather. Cropping can hide the runway or the plane's nose; weather overlays can conceal a bad composition. Review a clear, unoverlaid source image as well. A passing image-load test or production build is not evidence of physical plausibility.

These remain illustrative scenes, not a reconstruction of a reported aircraft's attitude or an accurate airport diagram. Live maps use the separate pack map, geographic registration and sprite renderer.
