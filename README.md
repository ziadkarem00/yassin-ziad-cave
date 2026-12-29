# Yassin & Ziad's Tree Fort

The original illustrated desktop and mobile Tree Fort is the main experience. Its existing artwork, vinyl, Memory and Goofy buttons, photo screen, parchment, Instagram link and Basmala tribute are kept. The application remains a static site.

- Press the illustrated Memory or Goofy button (or N / G) to reveal a photo and its original caption. The verified manifest contains 59 normal and 95 goofy photos; each collection is shuffled without repeating until exhausted.
- Press the small Journal label (or J) for the optional notebook. Discoveries, favorites, notes, a hidden-gem draw, previous memory, a guessing game, date-locked local capsules, night mode and export are there, without changing the main canvas.
- Existing 2.0 browser data retains the same storage key and memory IDs. Notes, capsules and progress are stored only on the current browser, not shared or encrypted. The secret-date entrance is a playful ritual, not real access control; the existing published assets retain their previous visibility.
- Desktop landscape and mobile/portrait tablet use their respective original illustrations; control overlays are aligned to the painted buttons, screen and scroll. No new artwork is required.

## Development / deployment
Open through a static HTTP server. The existing Vercel project requires no framework or build changes. Keep all files under `assets/` unchanged. Add photos via the explicit manifest and original caption maps in `memories.js`.

Optional smoke tests: `npm install --no-save jsdom`, then `node tests/smoke.cjs`. Tests use a synthetic image loader, never export personal gallery photos. Local Chromium checks additionally compared original and restored artwork at 1440px desktop, 320/390px phones, 768/769px portrait tablets and 768px landscape; checked click zones and opened journal, memory, quiz, capsule and re-lock.
