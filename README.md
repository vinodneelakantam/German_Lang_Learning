# SprichDeutsch - German Language Learning Platform

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=flat-square&logo=githubpages&logoColor=white)](https://vinodneelakantam.github.io/German_Lang_Learning/)

A browser-based, interactive German language learning resource featuring voice-assisted listening chapters, grammar rules with practice drills, and dedicated job interview preparation modules.

---

## 🌐 Live Site

Experience the live application deployed on GitHub Pages:

🔗 **[https://vinodneelakantam.github.io/German_Lang_Learning/](https://vinodneelakantam.github.io/German_Lang_Learning/)**

---

## 📚 Content & Features Overview

The platform is structured into three main learning modules:

### 1. 🎧 Listening & Conversation Chapters
Dedicated chapter pages with interactive text-to-speech audio, role-play dialogues, and vocabulary:
- **Listening 01: Core Basics** – Greetings, time, numbers, question words, and everyday connectors.
- **Listening 02: Airport and Conversations** – Airport travel scenarios and practical conversation sentence structures.
- **Listening 03: Housing and Utilities** – Apartment hunting, tenancy terms, utilities, and daily household phrasing.
- **Listening 04: Work and Jobs** – Employment vocabulary, job applications, and workplace communication.
- **Listening 05: Health and Medical** – Doctor visits, pharmacy inquiries, symptoms, and medical consultation dialogues.
- **Listening 06: Transport and Commuting** – Public transit (U-Bahn/S-Bahn/Bus), directions, ticketing, and commuting phrases.
- **Listening 07: Role Play Scenarios** – Practical situational dialogues (supermarket shopping, job center appointments, doctor visits, and more).
- **Listening 08: German to German Basics** – German-only dialogues across 10 everyday topics (*Alltagsthemen*) for immersion.

### 2. 📖 Grammar & Structure Chapters
Pattern-based grammar explanations with sentence frames and practice drills with answer keys:
- **Grammar 08: Word Conjugation (Present Tense)**:
  - Core conjugation formulas for regular present-tense verbs.
  - Pronoun and ending mappings.
  - Special stem rules (verbs ending in *-t/-d*, *-s/-ss/-x/-z*, and *-eln*).
  - High-frequency regular verb tables and common stem-changing/irregular essentials.
  - Interactive practice drills with revealable answers.
- **Grammar 09: der / die / das (Article + Noun Mastery)**:
  - Gender identification rules and noun ending pattern hints.
  - High-frequency noun bank with 220+ curated nouns categorized by article (*der*, *die*, *das*).
  - Sentence frames for fast conversational usage.
  - Minimal pairs awareness (same spelling with different gender and meaning).
  - Practice drills with answer keys.

### 3. 💼 Interview & Resume Preparation Hub (`Germ_Intro_Resume/`)
Specialized modules tailored for German technical job interview preparation:
- **Chapter 1: Intro Script** – 180-second German self-introduction script with sentence-by-sentence voice playback and speech recording practice.
- **Chapter 2: Company Q&A** – Structured German answers to common interview and company questions.
- **Chapter 3: Experience Walkthrough** – Role-by-role resume and engineering experience walkthrough in German.
- **Chapter 4: 100 Regelmäßige Verben** – Reference table and pronunciation of 100 essential regular German verbs.
- **Chapter 5: 100 Unregelmäßige Verben** – Interactive irregular verb guide with present, past (*Präteritum*), and perfect/future examples.
- **Chapter 6: Modalverben im Interview** – Modal verb structures (*können*, *müssen*, *dürfen*, *wollen*, *sollen*, *möchten*) applied to professional interview settings.
- **Chapter 7: Doppelkonnektoren Q&A** – Interview answers using two-part connectors (*entweder...oder*, *sowohl...als auch*, *weder...noch*, *nicht nur...sondern auch*, *zwar...aber*).
- **Chapter 8: Familienbeziehungen im Interview** – Visual family tree and interactive family relations speaking practice.

---

## ⚡ Interactive Audio & Playback Features

- **Browser Speech Synthesis**: Built-in Web Speech API integration for natural German pronunciation. Click any word or phrase to listen.
- **Speed Control**: Adjust playback rate dynamically (Slow `0.5x`, Normal `1.0x`, Fast `1.5x`).
- **Continuous Autoplay**: Auto-play through categories and seamless cross-chapter autoplay progression via URL query parameters (`autoplay=1&rate=1.0`).
- **Speech Recognition / Recording**: Voice recording support in interview modules for self-evaluation and speaking practice.
- **Visual Feedback**: Real-time row highlighting and playback status indicator during audio playback.

---

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3 (Modern Flexbox/Grid layouts, Responsive design), Vanilla JavaScript (ES6+).
- **APIs**: Web Speech API (`SpeechSynthesis` & `SpeechRecognition`).
- **Data**: Client-side JSON datasets for verbs and Q&A.
- **Hosting**: GitHub Pages (Static site, zero build tooling or external runtime dependencies required).

---

## 🚀 How to Run Locally

Because the project uses standard web technologies, no build step or package manager installation is needed.

### Option 1: Open Directly in Browser
Open `index.html` directly in any modern web browser:
```bash
# On macOS
open index.html

# On Linux
xdg-open index.html

# On Windows
start index.html
```

### Option 2: Run a Local HTTP Server (Recommended)
Running via a local web server is recommended for full functionality (especially for the JSON-backed data chapters in the interview hub):

```bash
# Clone the repository
git clone https://github.com/vinodneelakantam/German_Lang_Learning.git
cd German_Lang_Learning

# Start a lightweight Python HTTP server
python3 -m http.server 8000
```

Then open your browser and navigate to:
```
http://localhost:8000/
```

> **Note on Audio:** For best speech synthesis and speech recognition performance, use an up-to-date Chromium-based browser (Google Chrome or Microsoft Edge).

---

## 📁 Repository Structure

```
German_Lang_Learning/
├── index.html                           # Main landing page & chapter navigator
├── README.md                            # Project documentation
├── assets/
│   ├── app.css                          # Shared stylesheet
│   └── chapter.js                       # Audio playback and autoplay engine
├── Grammar/
│   ├── chapter-08-word-conjugation.html # Verb conjugation patterns & drills
│   └── chapter-09-articles-der-die-das.html # der/die/das noun bank & rules
├── Listening/
│   ├── chapter-01-core-basics.html      # Greetings, numbers, connectors
│   ├── chapter-02-airport-and-conversations.html # Travel & airport dialogues
│   ├── chapter-03-housing-and-utilities.html     # Living & tenancy vocabulary
│   ├── chapter-04-work-and-jobs.html    # Employment & workplace phrases
│   ├── chapter-05-health-and-medical.html        # Medical & pharmacy dialogues
│   ├── chapter-06-transport-and-commuting.html   # Commute & transit practice
│   ├── chapter-07-role-play-scenarios.html       # Daily practical role-plays
│   └── chapter-08-german-only-topics.html        # German-only immersion topics
└── Germ_Intro_Resume/
    ├── index.html                       # Interview module chapter hub
    ├── styles.css                       # Interview hub stylesheet
    ├── app.js                           # Interview hub interactive logic
    ├── voice-playback.js                # Speech synthesis & recording logic
    ├── chapter-intro.html               # 180-second self-introduction
    ├── chapter-company-qa.html          # Company-specific Q&A
    ├── chapter-experience.html          # Engineering experience walkthrough
    ├── chapter-regular-verbs.html       # 100 regular verbs
    ├── chapter-irregular-verbs.html     # 100 irregular verbs
    ├── chapter-modal-verbs.html         # Modal verbs in interviews
    ├── chapter-doppelkonnektoren-qa.html # Two-part connectors Q&A
    ├── chapter-family-relations.html    # Family tree & relationships
    └── data/                            # JSON datasets for verbs & Q&A
        ├── regular-verbs.json
        ├── irregular-verbs.json
        ├── modal-verbs.json
        ├── doppelkonnektoren-qa.json
        └── family-relations.json
```

---

## 👤 Author

**Vinod Kumar Neelakantam**
- LinkedIn: [linkedin.com/in/vinodneelakantam](https://www.linkedin.com/in/vinodneelakantam/)

