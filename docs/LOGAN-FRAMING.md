# Match the original LoganWatch framing

The November 21, 2026 illustration revision uses the original LoganWatch image for each flight phase as a direct camera, perspective, aircraft-scale and pixel-style reference. The local airport supplies the landscape and terminal identity. The active day/night pairs are in `public/airports/aep/logan-framing/` and `public/airports/mde/logan-framing/`; older assets remain available.

The earlier climb aircraft occupied approximately 43–45% of the frame width. The new climb scenes use approximately 30%, comparable to the original Boston illustration. Takeoff, landing and taxi retain progressively closer views appropriate to the phase. Scale is judged against the corresponding Boston phase, not forced to be identical across every scene.

The cameras follow the phase references: a rear view toward the runway for approach, a low three-quarter runway view for landing and takeoff, a three-quarter taxi view, and a wide view with the climbing aircraft high on the right. Main-wheel contact, extended versus retracted gear, separate airborne shadows and the taxi centerline must remain plausible. The nose-wheel centerline was corrected in both taxi scenes before deriving night companions.

AEP retains its flat Buenos Aires waterfront and broad Río de la Plata. MDE retains its inland Rionegro plateau, green hills and rural roofs. These are illustrative settings, not registered maps or navigation diagrams. Map artwork and map aircraft sizes are separate from this revision.

All images use the built-in image-generation tool, with one call per scene or lighting variant. Night companions are illumination-only edits of their accepted daytime scene, using Boston's night palette as a reference. The sky is left free of baked-in weather; night pavement stays dry. Exact prompts and input roles are recorded in [the prompt manifest](artwork/logan-framing-prompts.json). WebP delivery uses quality 90 and the established 1672×941 canvas.

Classic flight images now honor the same object-position and phase-dependent phone TV framing as the Boston layered images. Check the actual app at phone and desktop sizes: a good full-width source can still be cropped poorly in the UI. Compare day, dusk crossfade and night as well as rain, fog, snow and unavailable weather. The [geometry checklist](SCENE-GEOMETRY.md) remains applicable; its original fixed side-profile construction describes the earlier revision, not a requirement to discard the original Boston camera angles.

In the ordinary phone view, the viewing-point picker and phase badge sit along the artwork's bottom edge. Their previous top placement covered the climbing aircraft's cockpit and the approaching aircraft's tail. A shared artwork-height property keeps the picker aligned with the image at different screen sizes. Approach uses a 30% horizontal focal point to retain MDE's left wingtip in the narrow crop. TV mode retains its own controls.
