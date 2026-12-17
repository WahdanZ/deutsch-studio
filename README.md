# Deutsch Studio B1
Personal German-learning PWA with Egyptian Arabic explanations, vocabulary, grammar, listening, speaking, flashcards, quizzes and a study plan. Current coverage: Lektion 1–4 (v1.1.0). New material includes relative clauses, prepositions, obwohl/trotzdem, and exam-style email writing. Lesson 3–4 audio uses the device German voice; offline audio requires an installed local voice. Original lessons retain embedded synthetic audio.

## Hosting
GitHub Pages: Settings → Pages → Deploy from a branch → main → / (root) → Save.
Expected URL: https://wahdanz.github.io/deutsch-studio/

## Future updates
Keep the same origin and path. Add new lessons without removing previous content or renumbering existing progress IDs. Increment CACHE in sw.js whenever cached assets change. Verify the app online, offline, after an update, and with existing local progress. Do not commit private lesson PDFs or recordings without permission. External recordings require connectivity and appropriate access. Embedded speech is synthetic; high-quality device voices depend on the device. Progress is local to the browser, not synced across devices.

## Lesson 3–4
Content is in lessons-03-04.js. Word IDs 100–149 and grammar indices 8–12 are stable. The new writing draft and checklist use a separate localStorage key; they are not included in the old vocabulary export. The source PDF is not published.
