# Verification report — 2026-12-03

- Release-builder local Python unittest: 8 passed, including seven bad-path cases and approval/hash/overwrite gates. Synthetic fixtures only.
- Builder blob matches local tested file: aa7ea0c992cd36b18a24139427254b3bb0453439.
- Test blob: 3fce8ff8416da7954f191020fe303a77a0bd3907; matches local tested file: true.
- Free candidate four-file static checks: {"name":true,"description":true,"links":true,"noClientTerms":true,"noKnownCredentialPatterns":true}.
- All original V20 sections inventoried in SOURCE-AUDIT.md. This is preliminary triage, not a full independent source, history or license audit.
- No commercial package built; manifest remains empty until distribution rights approval.
- No After Effects host or multi-agent execution was available. No claim of AE render, model evaluation, Agensi approval or payment eligibility.
- Official packaging and specification: https://www.agensi.io/docs/packaging and https://agentskills.io/specification .

## RC3 additional verification
12 local Python storyboard checker tests passed. The 4-scene synthetic demo at 30 fps / 360 frames returned ok=true, no errors or warnings. The tested checker blob is 6bd06f435cd36765de8ac8a68301a789ae5c16dd; test blob 3a5a60303eb835f3b09d926d34c4f69cb42b105d. No external services were used. Total: 20 locally passing unit tests across two tools, not a claim of 20 AE or agent evaluations.

## Core helper repair verification
15 additional local tests passed (13 SVG geometry and input validation, 2 local FFmpeg tests including concurrent operations). The audio helper now uses a unique automatically cleaned temporary directory, an explicit local protocol whitelist, timeouts and bounded streaming reads. The SVG parser handles relative/absolute M/L/H/V/C/S/Q/T/Z, rejects arcs until converted to cubics, and preserves closing tangents. Source and unified bundle were updated together. Tested blobs: audio a16194ebebd349e9554006c5dc7440ace96f5e4d; SVG b7a6c87f24497aaea5599119c6e6975330265b99. Total 35 passing local unit tests across four utilities. This does not validate AE rendering, all SVG formats or all V20 source files.

## Merged source and preview archive verification
After both pull requests were merged, all 29 sections in ALL_IN_ONE.md were compared individually to the corresponding main-branch files (ignoring outer whitespace and generated fences); all 29 matched. A six-file Free RC3 review ZIP was assembled from exact Git blob-matched files, passed the release payload validator and ZIP integrity verification, and ran its sample successfully. Archive size: 6861 bytes; SHA-256: 84380742ee8e784d20f2a0b8acbc08b9ec3eec2177fcdf336e12c6a25b365c25. This preview is not an approved production build; the production manifest is deliberately still empty. No marketplace submission.

## RC4 continuation — 2026-12-03
- Added original standalone editable AE introduction example: 12 seconds, 30 fps, four scenes, nine layers, portrait/landscape, Arabic/English. Node syntax check and five mock-host cases passed (both orientations, cancellation, missing project, synthetic host error). Native AE and Arabic shaping still unverified. Exact tested JSX blob 7de55b95313066e1773b61201cb5b44f0cb7da14; test blob dc8329e825728fa907f26de1e7b1ad733cc29431.
- Repaired original stereo WAV writer: equal nonempty finite channels, RIFF size check, no overwrite, chunked writes. Seven local unittest cases passed, including clipping/PCM metadata and overwrite preservation. Exact writer blob 56a309943b61c6d4c1770c8f008027682a5e8531; test blob 45e7c298f9734a9898575c24a287fbee31b73686. Prior reported 35 unit tests plus 7 new = 42 cumulative; five additional mock-host cases are separate. Prior tests were not all rerun in this session.
- Free RC4 review archive: 9 files, 11215 bytes, SHA-256 1f9205c61df83166fa25522e4099c722df7991cc38a58d2f517ef078e52510b3. All nine Git blob hashes matched the main-branch files. Independent local validation: parsed YAML, name/description/compatibility lengths, references, known credential and client patterns, Python syntax, script size and ZIP byte integrity; sample storyboard returned ok=true (360 frames, no warnings). No Agensi scan was run.
- Current upstream license declarations: Motionmaxxing Apache-2.0 and Motalim MIT; source register records independent clearance requirements. Draft license is not an effective grant. The native/agent test matrix is unexecuted.
- Repository remained public when checked. No new Pro material published, no production manifest approvals or marketplace submission.
