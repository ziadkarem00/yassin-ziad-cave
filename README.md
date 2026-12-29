# Yassin & Ziad's Tree Fort — Memory Machine 2.0

A static, responsive friendship clubhouse, keeping the original photo collection, captions, playful secret-date opening and music controls. No hosting migration or build pipeline is required.

## Explore
- **Memory Machine:** draw from verified decks, discover rare cards, step backward and save favorites. Each deck avoids repetition until exhausted. Unavailable images are skipped within a bounded retry loop.
- **Archive:** browse discovered memories, search the original Arabic or English captions and local notes, filter by favorites or collection.
- **Crashout Arcade:** guess the context of a photo from four different captions. Correct answers count toward your score.
- **Time Capsule:** leave a dated note to reveal on a future visit.
- **Journal:** add notes to discovered memories, export locally saved progress, favorites, notes, score, theme and capsules as JSON.

Everything in the journal is stored on the current browser. It is not shared across devices or encrypted. The date screen remains a playful entrance, not an authentication system. A real restricted-access version requires protecting both the hosting and source/media access separately.

## Add or edit a memory
The original captions and explicit list of committed photo paths are in `memories.js`. Add new photo files under the matching gallery folder, add their manifest records, and set their captions in the matching story object. For browser-only notes, use the editor in the Memory Machine; it does not modify original captions.

## Testing
The site is static: use an ordinary HTTP static server or the existing Vercel project. For optional automated DOM smoke tests, install jsdom locally (development only) and run `node tests/smoke.cjs` from the root.
The smoke test uses synthetic image fixtures and no private media downloads. It covers the date entrance, verified gallery counts, 59 unique normal draws, missing-image recovery, favorites, local notes, archive filtering, hidden gems, quiz, capsule, theme persistence and re-lock.
