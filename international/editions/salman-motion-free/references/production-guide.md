# Production guide

## Storyboard
For each shot record ID, in/out time, subject, composition, foreground/midground/background, on-screen copy, motion, transition and source asset. Use an establishing shot before details. Set a consistent direction for motion across cuts. A transition should follow a visual relationship rather than an arbitrary effect.

## Arabic typography
Use a font with Arabic glyph coverage; use a shaping-capable renderer and RTL paragraph direction where available. Keep text editable. Do not reverse Unicode character order. Inspect joined letters, marks and line wrapping visually. Avoid scaling text to force an overcrowded layout; rewrite only with permission. Never regenerate a verified religious quotation as an image without checking the exact text.

## Logo
Keep the final mark unchanged. For a simple reveal use opacity, position or a mask on the original mark, then hold the approved lockup. Trim Paths on an outline is not equivalent to handwriting along a centerline. For actual handwriting, obtain or construct a separate centerline and test mask coverage.

## Motion and framing
Default to a restrained ease-in/ease-out with a stable endpoint. For parallax place foreground and background at different apparent depths and keep subject framing stable. Check overscan at all camera extrema. For a vertical version move the text into its own safe area and redesign the arrangement. Do not assume that a landscape crop preserves content.

## Timing and delivery
For supplied SRT or timecodes use the given timing as the source of truth. Use a continuous shot map; distinguish spoken audio from on-screen text. If the user authorizes an outro, allocate it within the required duration and avoid cutting a syllable or final word. Confirm real audio sync in playback; waveform energy is not word recognition.

## After Effects draft code
Use ES3 for JSX, var and conventional loops; keep expressions separate from JSX. Refer to native properties using match names. Reacquire references after inserting into indexed property groups. Check dimensionality and missing assets before assigning values. Group edits with beginUndoGroup and endUndoGroup in a finally block. Work on a new comp or disposable project, not the user's only copy. Do not save, close or replace a project without approval. Run syntax checks separately from actual AE execution, and report each accurately.
