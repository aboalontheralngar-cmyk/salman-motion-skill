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
