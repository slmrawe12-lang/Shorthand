# Forkner recognition prototype v2

Based on the previous improved project. Import into a separate Replit project or branch. Run the existing workspace setup and dev command (see replit.md). Existing personal symbols use the same storage key; browser storage is origin-specific.

Changes: bounded dynamic-programming segmentation with whole-stroke candidates, direction/shape/position/size scoring, alternative readings, provisional status during drawing, unknown-outline marker, repeat training without reopening the trainer. Starter templates are illustrative approximations of selected forms from the supplied 1955 textbook lessons 1–3; they are not a complete alphabet. The earlier four generic rules are replaced. Personal templates remain supported. Training five samples per mark is recommended, not enforced.

Limitations: provisional reading appears in status, committed at pen lift; no cross-stroke word grouping, detached-vowel attachment, dictionary expansion or full textbook implementation. Synthetic tests are not real handwriting validation. No browser or Apple Pencil testing performed. Segmentation is bounded to ten pieces per stroke. Long or ambiguous outlines may be wrong; edit the transcript. No external API.

Test from repository root with globally installed TypeScript:
```
tsc artifacts/pencil-shorthand/src/recognition.ts --target es2020 --module commonjs --strict --outDir /tmp/forkner-test
node tests/recognition.cjs /tmp/forkner-test/recognition.js
```
