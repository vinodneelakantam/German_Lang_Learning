# SprichDeutsch - English <-> German Trainer

A browser-based German learning app focused on listening, pronunciation, and everyday conversation practice.

Live site:
https://vinodneelakantam.github.io/German_Lang_Learning/

## Current Contents

The repository currently includes:

1. Home chapter selector page
2. 8 listening chapters (`Listening/chapter-01` to `Listening/chapter-08`)
3. 2 grammar chapters (`Grammar/chapter-08-word-conjugation.html` and `Grammar/chapter-09-articles-der-die-das.html`)
4. Shared playback engine in `assets/chapter.js`
5. Shared styling in `assets/app.css`

## Listening Chapters

1. Listening 01: Core Basics
2. Listening 02: Airport and Conversations
3. Listening 03: Housing and Utilities
4. Listening 04: Work and Jobs
5. Listening 05: Health and Medical
6. Listening 06: Transport and Commuting
7. Listening 07: Role Play Scenarios
8. Listening 08: German to German Basics (German-only role play topics)

## Grammar Chapters

1. Grammar 08: Word Conjugation (Present Tense)
2. Grammar 09: der die das (Article + Noun)

This grammar page includes:

1. Core regular verb endings
2. Pronoun-to-ending mapping
3. Key early spelling rules
4. High-frequency verb conjugation tables
5. Quick practice exercises with answer key

Grammar 09 includes:

1. Core article + noun method
2. Pattern hints by noun endings
3. High-frequency noun sets for der/die/das
4. Sentence frames for everyday speaking
5. Practice drill with answer key

## Playback and Practice Features

1. Click-to-speak rows/cells using browser Web Speech API (speech synthesis)
2. Playback controls: Play/Resume, Pause, Stop
3. Speed control: Slow (0.5), Normal (1.0), Fast (1.5)
4. Auto-Play-Next topics within a chapter
5. Cross-chapter continuous playback for listening chapters (01 to 08) when autoplay is enabled
6. Role-play mode with speaker-based voice selection (for configured chapters)

## How Playback Progression Works

If Auto-Play-Next is enabled and you start from an earlier listening chapter, the app can continue automatically through later listening chapters in sequence without restarting manually.

## Project Structure

```
.
|- index.html
|- README.md
|- assets/
|  |- app.css
|  |- chapter.js
|- Grammar/
|  |- chapter-08-word-conjugation.html
|  |- chapter-09-articles-der-die-das.html
|- Listening/
	|- chapter-01-core-basics.html
	|- chapter-02-airport-and-conversations.html
	|- chapter-03-housing-and-utilities.html
	|- chapter-04-work-and-jobs.html
	|- chapter-05-health-and-medical.html
	|- chapter-06-transport-and-commuting.html
	|- chapter-07-role-play-scenarios.html
	|- chapter-08-german-only-topics.html
```

## Run Locally

No build step or server is required.

1. Clone the repository:

	```bash
	git clone https://github.com/vinodneelakantam/German_Lang_Learning.git
	```

2. Open `index.html` in a modern browser.

For best speech synthesis voice availability, use an up-to-date Chrome or Edge browser.

