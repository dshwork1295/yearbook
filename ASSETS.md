# Asset provenance

All classroom scenes, the cover illustration, botanical SVGs, student and adult portraits, the Lottie star data, and the two local video keepsakes were created for this fictional prototype. No real student photographs, recordings, identities, or external stock media are used.

- `public/yearbook/illustrations/*.svg`: original procedural vector artwork. Regenerate with `node scripts/create-assets.mjs`.
- `public/yearbook/videos/memory.mp4` and `graduation.mp4`: original eight-second slow zoom compositions made from the local illustrations with FFmpeg. Audio is a generated tone. Captions are local WebVTT.
- `public/yearbook/audio/classroom.mp3`: original synthesized twelve-second melody.
- `public/yearbook/animations/star.json`: original Lottie shape/keyframe data.
- Paper-flip audio: generated locally with Web Audio; disabled by default.
- Fredoka, Nunito, and Caveat: bundled from their `@fontsource` packages under the SIL Open Font License. Package license files remain available in `node_modules/@fontsource/*/LICENSE` after installation.
- Lucide icons: ISC licensed via `lucide-react`.

Dependencies retain their upstream licenses. No remote media services or API keys are required.
