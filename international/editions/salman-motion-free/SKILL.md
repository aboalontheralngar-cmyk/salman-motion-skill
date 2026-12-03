---
name: salman-motion-free
description: Plan Arabic and multilingual motion graphics, storyboards, logo reveals, typography, camera moves and short social videos. Use when designing Adobe After Effects scenes, editable motion layouts, or timing supplied narration and captions. Produces production plans and draft JSX when requested; does not render or operate After Effects without the required host.
compatibility: Planning works in a text-capable agent. Executing generated JSX requires a licensed Adobe After Effects installation and local file access with user permission. Python 3 is optional for the local timing checker. No external services are required for planning.
metadata:
  author: Salman Alnajjar
  version: "21.0.0-rc4"
---

# Salman Motion Free

## Scope
Create a coherent visual plan before animation. Preserve the user’s source artwork, text, audio and branding. Choose the language of the user. Use Arabic shaping, RTL layout and verified text when Arabic is requested. Read [production guide](references/production-guide.md) for technical details and [example](references/example.md) for a synthetic demonstration.

## Workflow
1. Establish audience, message, intended deliverable, aspect ratio, duration, available source assets and whether an editable project is required. Infer reversible defaults when possible and label them.
2. Build a storyboard with time ranges, scene objective, focal point, assets, text, entrance, hold, exit and transition. Use the actual supplied timestamps; do not invent lyrics or claim to have heard unavailable audio.
3. Choose a consistent style: typography-led, simple logo reveal, layered illustration or explanatory graphics. Match the client’s supplied identity rather than any predefined palette.
4. Lay out safe margins and reading order. Use a single focal point; check Arabic joining, punctuation, diacritics and mixed-direction text. Recompose for portrait rather than cropping landscape.
5. Plan keyframes in seconds and frames. Give every scene a purposeful entrance, readable hold and connected exit. Avoid unnecessary zoom, excessive overshoot and simultaneous competing motion.
6. If JSX is requested, use ExtendScript-compatible syntax, native editable layers, stable property match names, verified dimensions and explicit error reporting. Never overwrite the original project. Provide draft code, not a claimed completed render.
7. Deliver the scene table, required assets and assumptions, plus an acceptance checklist. If real AE execution or video rendering is possible with user approval, inspect the resulting frames and record actual findings.

## Safety
See [privacy and permissions](PRIVACY.md). Do not send source assets, project data or identity details externally without explicit authorization. Use user-selected input and output paths only. Never enable network/file permissions, install dependencies or change project-wide settings silently. Never claim that an image, JSX or render was produced if only a plan was written. Do not reproduce third-party artwork or distribute fonts unless licensed.

## Acceptance
All scenes cover the requested time range without accidental gaps or overlaps; each caption is readable; logo proportions are intact; editable elements remain separate; no source is overwritten. Clearly distinguish planned, generated, syntax-checked, executed and visually verified results. Advanced features not in this free edition must not be advertised as present.

## Optional timing checker
When the user asks for frame-level verification, prepare a JSON storyboard using [the synthetic example](examples/storyboard.json). Use integer fps and half-open frame ranges [in_frame, out_frame); use one unique ID per primary scene, and keep ranges contiguous. Intentional layered transitions belong in each scene's visual plan, not overlapping primary ranges. Run the standalone [checker](scripts/storyboard_check.py) with the user-selected JSON path if Python and local execution are available. It reads at most 2 MB, reports JSON to stdout and makes no network requests or output file changes. Use the exit status and errors to repair the plan; warnings need visual review. It cannot verify audio, Arabic shaping or actual AE output.

## Editable introduction demo
For a simple original AE introduction, read [demo instructions](references/demo-instructions.md) and offer the [JSX template](templates/intro_demo.jsx). It is a standalone, user-run example, not a universal generator. It creates one new composition only after explicit confirmation, with four sequential scenes and editable shape and text layers. The user chooses landscape or portrait and Arabic or English. No imports, saving, networking or rendering. Do not claim native AE execution, Arabic shaping or visual quality was verified by the mock-host tests.
