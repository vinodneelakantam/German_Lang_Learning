# SprichDeutsch - English <-> German Trainer

A browser-based German learning app for chapter-wise listening, role-play, and grammar practice.

Live site:
https://vinodneelakantam.github.io/German_Lang_Learning/

## Current Contents

The repository currently includes:

1. Home chapter selector page: index.html
2. 8 listening chapters: Listening/chapter-01 to Listening/chapter-08
3. 2 grammar chapters: Grammar/chapter-08 and Grammar/chapter-09
4. Interview intro resume chapter hub: Germ_Intro_Resume/index.html
5. Shared playback and rendering engine: assets/chapter.js
6. Shared styling: assets/app.css

## Listening Chapters

1. Listening 01: Core Basics
2. Listening 02: Airport and Conversations
3. Listening 03: Housing and Utilities
4. Listening 04: Work and Jobs
5. Listening 05: Health and Medical
6. Listening 06: Transport and Commuting
7. Listening 07: Role Play Scenarios
8. Listening 08: German to German Basics (German-only role plays)

## Grammar Chapters

1. Grammar 08: Word Conjugation (Present Tense)
2. Grammar 09: der die das (Article + Noun)

Grammar 08 currently covers:

1. Core formula for regular present-tense verb endings
2. Pronoun and ending mapping
3. Early spelling rules (-t/-d stems, s/ss/x/z endings, -eln verbs)
4. High-frequency regular verb conjugation table
5. Stem-changing and irregular essentials (for common verbs)
6. Practice drill with answer key

Grammar 09 currently covers:

1. Core article + noun learning method
2. Pattern hints by noun endings
3. High-frequency noun bank by article (220+ nouns total across der/die/das)
4. Sentence frames for fast speaking
5. Minimal pair awareness (same form, different gender/meaning)
6. Practice drill with answer key

## Playback and Practice Features

1. Click-to-speak per table cell using browser speech synthesis
2. Playback controls: Play/Resume, Pause, Stop
3. Speed control in UI: 0.5, 1.0, 1.5
4. Auto-Play-Next across categories in a chapter
5. Cross-chapter autoplay for listening chapters 01 to 08 (with rate preserved in URL params)
6. Role-play playback support for:
   - two-column bilingual lines
   - speaker-text German-only mode with speaker-based voice hints
7. Active row highlighting and playback status updates while audio runs

## Playback Progression

When Auto-Play-Next is enabled, playback can continue from the current listening chapter to the next chapter in sequence using URL parameters.

Supported URL parameters:

1. autoplay=1
2. rate=<number>

## Project Structure

```
.
|- index.html
|- README.md
|- assets/
|  |- app.css
|  |- chapter.js
|- Germ_Intro_Resume/
|  |- index.html
|  |- chapter-intro.html
|  |- chapter-company-qa.html
|  |- chapter-experience.html
|  |- chapter-regular-verbs.html
|  |- chapter-irregular-verbs.html
|  |- chapter-modal-verbs.html
|  |- chapter-doppelkonnektoren-qa.html
|  |- chapter-family-relations.html
|  |- app.js
|  |- voice-playback.js
|  |- styles.css
|  |- data/
|     |- regular-verbs.json
|     |- irregular-verbs.json
|     |- modal-verbs.json
|     |- doppelkonnektoren-qa.json
|     |- family-relations.json
|- Grammar/
|  |- chapter-08-word-conjugation.html
|  |- chapter-09-articles-der-die-das.html
|- Listening/
|  |- chapter-01-core-basics.html
|  |- chapter-02-airport-and-conversations.html
|  |- chapter-03-housing-and-utilities.html
|  |- chapter-04-work-and-jobs.html
|  |- chapter-05-health-and-medical.html
|  |- chapter-06-transport-and-commuting.html
|  |- chapter-07-role-play-scenarios.html
|  |- chapter-08-german-only-topics.html
```

## Run Locally

No build step is required.

1. Clone the repository:

```bash
git clone https://github.com/vinodneelakantam/German_Lang_Learning.git
```

2. Open index.html directly in a modern browser.

Optional local server:

```bash
cd German_Lang_Learning
python3 -m http.server 8000
```

Then open http://localhost:8000

For best speech synthesis voice availability, use an up-to-date Chrome or Edge browser.

