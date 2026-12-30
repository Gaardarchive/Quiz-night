# Party Henrik — Batch Audio Workflow (10 Batches)

> **Reconciled Count:** All **168 recommended clips** (`84` DA + `84` EN) are included **exactly once**:  
> **1 completed clip** (`party/da/host/soundCheck`) + **167 remaining clips** across **10 batches** (`da-01`..`da-05`, `en-01`..`en-05`).

| Batch | Lang | Clips | Contents | Paste File |
| :---: | :---: | :---: | :--- | :--- |
| **DA-01** | `da` | **19** | 10 remaining `host/*` (`soundCheck` done!) + `intro`, `r1–r4`, `final` | `docs/audio/batches/da-01.txt` |
| **DA-02** | `da` | **16** | Round 1 (`fr-q01`–`fr-q08` prompt & reveal) | `docs/audio/batches/da-02.txt` |
| **DA-03** | `da` | **16** | Round 2 (`fr-q09`–`fr-q16` prompt & reveal) | `docs/audio/batches/da-03.txt` |
| **DA-04** | `da` | **16** | Round 3 (`fr-q17`–`fr-q24` prompt & reveal) | `docs/audio/batches/da-04.txt` |
| **DA-05** | `da` | **16** | Round 4 (`fr-q25`–`fr-q32` prompt & reveal) | `docs/audio/batches/da-05.txt` |
| **EN-01** | `en` | **20** | All 11 `host/*` + `intro`, `r1–r4`, `final` | `docs/audio/batches/en-01.txt` |
| **EN-02** | `en` | **16** | Round 1 (`fr-q01`–`fr-q08` prompt & reveal) | `docs/audio/batches/en-02.txt` |
| **EN-03** | `en` | **16** | Round 2 (`fr-q09`–`fr-q16` prompt & reveal) | `docs/audio/batches/en-03.txt` |
| **EN-04** | `en` | **16** | Round 3 (`fr-q17`–`fr-q24` prompt & reveal) | `docs/audio/batches/en-04.txt` |
| **EN-05** | `en` | **16** | Round 4 (`fr-q25`–`fr-q32` prompt & reveal) | `docs/audio/batches/en-05.txt` |

---

## Option A — Preferred (ElevenLabs Studio Chapters / Numbered MP3s)

1. Open **ElevenLabs Studio** and choose **Jerry B. – Announcer & Broadcast Voice (Eleven v4)**.
2. Open a batch file (start with `docs/audio/batches/da-01.txt`). Each paragraph separated by a blank line is **one clip** in exact playback order.
3. Put one paragraph per **Chapter** (or **block** if your plan supports *"Separate blocks ZIP"*), generate the batch, and export the ZIP as **MP3 44.1 kHz, 128 kbps**.
4. Unzip the MP3s into `audio-inbox/da-01/` (exact folder name matching the batch ID).
5. Preview mapping first (optional dry run):
   ```powershell
   npm.cmd run import:audio -- da-01 --dry-run
   ```
6. Import, rename, register in `manifest.json`, and validate in one command:
   ```powershell
   npm.cmd run import:audio -- da-01
   ```

---

## Option B — Optional (Single Combined MP3 Split on Silence)

If your plan exports a single merged MP3 per batch instead of separate files:

1. Install free local `ffmpeg` once:
   ```powershell
   winget install Gyan.FFmpeg
   ```
2. Export the batch MP3 with a clean **1.0–1.5 second pause** between paragraphs.
3. Run:
   ```powershell
   npm.cmd run import:audio -- da-01 C:\path\to\da-01.mp3 --split
   ```
   *(If the silence detector finds the wrong segment count, tune `--min-silence=0.75` or `--noise=-35dB`.)*

---

## Anytime You Add or Replace a Single MP3

Drop the file straight into `public/audio/party/<da|en>/<host|the-friday-regular>/<clipName>.mp3` and run:

```powershell
npm.cmd run sync:audio
npm.cmd run validate:audio
```
