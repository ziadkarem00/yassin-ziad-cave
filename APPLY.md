# Apply the upgrade

This is a drop-in code overlay for the original repository. It does not include or replace any of the existing image, illustration or audio assets. Keep the existing assets/ folder unchanged.

1. Create a new branch from main in the yassin-ziad-cave repository.
2. Extract this archive into the repository root, replacing index.html, script.js and style.css; add the new memories.js, README.md, APPLY.md and tests/smoke.cjs.
3. Preview the branch using the existing static hosting setup. Review on desktop and mobile before merging; the live production site remains unchanged until the branch is merged/deployed.

Validation: JavaScript syntax checks and DOM interaction tests passed; actual Chromium browser tests used synthetic image placeholders, verified 59 unique normal cards, favorites, archive, quiz, local notes, time capsule and responsive widths (320px and 390px). The actual gallery file paths were matched against all 154 committed photo filenames. The original binary media and live Vercel hosting were not tested in this preview.
