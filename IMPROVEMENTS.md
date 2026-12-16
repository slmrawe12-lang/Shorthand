# Pencil Shorthand – first revision

Changes: direction-sensitive template matching, distinct-label ambiguity detection, sparse straight stroke recognition, corrected horizontal and upward tolerances, resampled corner detection, SVG coordinate conversion, editable transcript, undo text, copy, timer cleanup and validation of stored symbols. Multiple examples can be saved with the same label.

Recognition thresholds are provisional. Six isolated synthetic recognition checks passed; the full browser build and Apple Pencil testing have not been performed. No new shorthand alphabet or multi-stroke recognition is included. Existing localStorage keys remain unchanged.

To try: import this project into a separate Replit project or branch. Install dependencies using pnpm install --frozen-lockfile and run the existing Replit workflow, or run pnpm --filter @workspace/pencil-shorthand dev with the environment required by vite.config.ts. Compare against the original with real handwriting before merging.
