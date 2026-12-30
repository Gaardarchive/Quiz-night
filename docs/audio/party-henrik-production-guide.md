# Party Henrik — ElevenLabs Production & Integration Guide

> **Selected Voice:** Jerry B. – Announcer & Broadcast Voice  
> **Model:** Eleven v4  
> **Goal:** Export clean, consistent MP3 clips in Danish (`da`) and English (`en`), drop them into `public/audio/`, and register them in `public/audio/manifest.json` — **zero code changes required for the 83 wired clips.**

---

## 1. Recommended ElevenLabs Settings (Keep Consistent Across Sessions!)

Use the exact same voice and baseline settings across all batches so Party Henrik sounds like one person from Question 1 to Question 32:

- **Voice:** `Jerry B. – Announcer & Broadcast Voice`
- **Model:** `Eleven v4`
- **Output format:** `MP3 — 44.1 kHz, 128 kbps` (crisp on pub speakers & TVs, tiny file size ~10–18 MB for the whole bilingual quiz)
- **Consistency tip:** Save a small test clip (`soundCheck.mp3`) first and keep it open as your volume/energy reference when exporting later batches.
- **Commercial licensing check:** Before publishing Quiz Night commercially, make sure all shipped MP3s were generated while on an active paid ElevenLabs tier (**Starter or higher**) — Free-plan audio is non-commercial only.

---

## 2. Folder Structure & Exact File Naming

Place exported MP3s under `public/audio/party/`:

```text
public/
  audio/
    manifest.json
    party/
      da/
        host/
          greeting.mp3
          libraryIntro.mp3
          setupIntro.mp3
          soundCheck.mp3
          curtainUp.mp3
          auditionLine.mp3
          roundIntro.mp3
          thinkingTime.mp3
          correctAnswer.mp3
          wrongAnswer.mp3
          timeUp.mp3
        the-friday-regular/
          intro.mp3
          r1-intro.mp3
          r1-summary.mp3
          r2-intro.mp3
          r2-summary.mp3
          r3-intro.mp3
          r3-summary.mp3
          r4-intro.mp3
          fr-q01-prompt.mp3
          fr-q01-reveal.mp3
          ...
          fr-q32-prompt.mp3
          fr-q32-reveal.mp3
      en/
        host/
          (same filenames)
        the-friday-regular/
          (same filenames)
```

---

## 3. Recommended Production Order (Save Credits & Spot Issues Early)

Don't generate all 168 clips blindly in one sitting. Follow this 4-batch sequence:

### Batch 1 — Smoke Test (6 clips total, ~2 minutes)
Generate these **first** in both `da` and `en`:
- `host/soundCheck.mp3`
- `the-friday-regular/intro.mp3`
- `the-friday-regular/fr-q01-prompt.mp3`

Register them in `manifest.json` and listen inside the live app on your TV/speakers. Confirm volume, warmth, pacing, and Danish pronunciation.

### Batch 2 — Host, Audition & Setup (20 remaining clips, 10 DA + 10 EN)
- `greeting`, `libraryIntro`, `setupIntro`, `curtainUp`, `auditionLine`, `roundIntro`, `thinkingTime`, `correctAnswer`, `wrongAnswer`, `timeUp`

### Batch 3 — Round Intros & Summaries (14 clips, 7 DA + 7 EN)
- `r1-intro`, `r1-summary`, `r2-intro`, `r2-summary`, `r3-intro`, `r3-summary`, `r4-intro`

### Batch 4 — All 32 Questions & Reveals (126 remaining clips)
Work round by round (R1 → R2 → R3 → R4), doing **Danish first** so you can quickly spot any pronunciation quirks (`Au`, `H.C. Andersen`, `Galdhøpiggen`, `1.440`, `42,195`), then **English**.

> **Skip for now:** `host/mute`, `host/unmute`, `host/languageSwitched` (captions handle them cleanly without spending credits).  
> **Optional:** `the-friday-regular/final` (we can wire this key into `QuizPlayerClient.tsx` whenever you're ready to replace the dynamic team-name Web Speech line on the victory screen).

---

## 4. Registering Clips in `public/audio/manifest.json`

Every entry maps the exact `clipKey` used by the app to its MP3 path:

```json
{
  "version": 1,
  "clips": {
    "party/da/host/soundCheck": {
      "path": "/audio/party/da/host/soundCheck.mp3",
      "source": "elevenlabs:jerry-b-v4"
    },
    "party/en/host/soundCheck": {
      "path": "/audio/party/en/host/soundCheck.mp3",
      "source": "elevenlabs:jerry-b-v4"
    },
    "party/da/the-friday-regular/intro": {
      "path": "/audio/party/da/the-friday-regular/intro.mp3",
      "source": "elevenlabs:jerry-b-v4"
    },
    "party/da/the-friday-regular/fr-q01-prompt": {
      "path": "/audio/party/da/the-friday-regular/fr-q01-prompt.mp3",
      "source": "elevenlabs:jerry-b-v4"
    },
    "party/da/the-friday-regular/fr-q01-reveal": {
      "path": "/audio/party/da/the-friday-regular/fr-q01-reveal.mp3",
      "source": "elevenlabs:jerry-b-v4"
    }
  }
}
```

### How the App Behaves Automatically
- If a `clipKey` **is listed** in `manifest.json` → plays the crisp ElevenLabs MP3 via `PrerecordedAudioProvider`.
- If a `clipKey` **is NOT listed yet** → falls back silently to browser Web Speech so partial batches are always playable!
- **Replay**, **Mute**, **Volume slider**, **Captions**, and Henrik's **talking animation** all work identically with MP3s.
- **No overlapping audio:** starting a new question or leaving the page immediately stops the current MP3.

---

## 5. Quick QA Checklist After Adding a Batch

- [ ] Filenames match `manifest.json` (watch capitalization on `soundCheck`, `libraryIntro`, `setupIntro`, `curtainUp`, `auditionLine`, `roundIntro`, `thinkingTime`, `correctAnswer`, `wrongAnswer`, `timeUp`).
- [ ] Hard-refresh browser (`Ctrl + Shift + R`) after editing `manifest.json` so the updated manifest loads.
- [ ] Verify volume feels even across prompts and reveals (no sudden clipping).
- [ ] Check tricky Danish pronunciations: `Au`, `Ag`, `Øresundsbroen`, `H.C. Andersen`, `Galdhøpiggen`, `Jotunheimen`, `1.440`, `42,195`.
- [ ] Test **Replay (`R`)**, **Mute**, **Volume slider**, and switching **DA ↔ EN**.
