# Party Henrik — Complete Audio Inventory (`Fredagsstamgæsten / Friday Night Fever`)

> **Selected Voice:** Jerry B. – Announcer & Broadcast Voice (ElevenLabs)  
> **Model Tested:** Eleven v4  
> **Languages:** Danish (`da`) & English (`en`) — Approved  
> **Character ID:** `party`  
> **Quiz Slug:** `the-friday-regular` (4 rounds × 8 questions = 32 questions)  
> **Status:** Planning & production package only — **no audio generated, no API connected, zero credits spent.**

---

## Summary Counts

| Category | Clips (DA) | Clips (EN) | Total (DA + EN) | Code Status |
| :--- | :---: | :---: | :---: | :--- |
| Host, setup, audition & timer (wired) | 11 | 11 | 22 | **Implemented & wired** |
| Quiz intro, round intros & round summaries | 8 | 8 | 16 | **Implemented & wired** |
| Question prompts (`fr-q01`–`fr-q32`) | 32 | 32 | 64 | **Implemented & wired** |
| Answer reveals + reactions (`fr-q01`–`fr-q32`) | 32 | 32 | 64 | **Implemented & wired** *(note below)* |
| **Subtotal — Wired Right Now** | **83** | **83** | **166** | Ready for `manifest.json` |
| Victory & closing (`final`) | 1 | 1 | 2 | **Needs implementation** *(currently dynamic team name via Web Speech)* |
| **Recommended Production Total** | **84** | **84** | **168** | |
| Optional / low-priority host clips (`unmute`, `mute`, `languageSwitched`) | 3 | 3 | 6 | Optional — can skip to save credits |
| **Grand Total Catalogued** | **87** | **87** | **174** | |

> **Important note on `explanations` in reveal clips:**  
> In `src/components/play/QuizPlayerClient.tsx`, the screen displays **answer + explanation + reaction**, while the fallback Web Speech string currently speaks **answer + reaction** only. Both production scripts include the **recommended full spoken reveal** (answer + short entertaining explanation + reaction) inside the single existing `fr-qXX-reveal` clip key so there are **no duplicate clips** and natural comedic flow. If you prefer strictly shorter clips, omit the explanation sentence from the ElevenLabs paste-in.

> **Note on `correctAnswer` / `wrongAnswer`:**  
> Because players play with **pen and paper** (no phone answer submission), Henrik cannot tell automatically if a table answered right or wrong during gameplay. Therefore `host/correctAnswer` and `host/wrongAnswer` are used on the **Choose Your Henrik** audition screen, while every question uses its own bespoke `fr-qXX-reveal` reaction in the live quiz.

> **Note on `captionsHidden`:**  
> `party.dialogue.captionsHidden` is caption-only UI text shown when captions are toggled off. **Do not generate audio for it.**

---

## Codebase Audit Findings

1. **Canonical clipKey pattern** (`src/lib/voice/types.ts` → `buildVoiceClipKey`):  
   `<henrikId>/<locale>/<scope>/<clipName>`  
   For Party Henrik: `party/da/...` and `party/en/...`
2. **Legacy unused keys found in `src/content/quizzes/data.ts`:**
   - `quiz/the-friday-regular/intro` (line 49)
   - `quiz/nordic-noir-and-nonsense/intro` (line 166)
   - `quiz/bangers-and-bad-decisions/intro` (line 283)
   - `quiz/blockbuster-alibi/intro` (line 400)  
   *Impact:* None currently. These are never passed to `HybridVoiceProvider` — the play screen uses `party/<locale>/the-friday-regular/intro`, and setup uses `party/<locale>/host/setupIntro`. Keep using the canonical format in `manifest.json`.
3. **Inline (hardcoded) lines not yet in `src/content/henriks/party.ts`:**
   - `party/<locale>/host/timeUp` is defined inline in `QuizPlayerClient.tsx` (line 222).
   - `party/<locale>/the-friday-regular/r1-summary` .. `r3-summary` are generated inline in `QuizPlayerClient.tsx` (line 378).
   - The `final` victory line is generated inline with the dynamic winning team name (`${leader}`) and has **no `clipKey`** yet.
4. **`party/<locale>/host/languageSwitched`** is defined in `party.ts` but **never triggered** when switching DA/EN.
5. **No dynamic team names in pre-generated audio:**  
   Pre-generated MP3s never say a team's custom name. On the final screen, either keep live Web Speech fallback for `${leader}`, or wire `party/<locale>/the-friday-regular/final` with a joyful generic closing line while highlighting the winning team on screen (recommended).

---

## 1. Host, Setup, Audition & Timer Clips (`party/<locale>/host/*`)

| clipKey (`<loc>` = `da` / `en`) | Ref | Delivery Style | Status | Exact Spoken Text (DA / EN) |
| :--- | :--- | :--- | :--- | :--- |
| `party/<loc>/host/greeting` | Homepage, host selection | Big warm smile, show-opening energy | **Implemented** | **DA:** JA, SKAT! Hæld noget med bobler op — nu er det showtime! <br>**EN:** YES DARLING! Pour yourself something fizzy — it's showtime! |
| `party/<loc>/host/libraryIntro` | `/quizzes` page | Playful announcer buildup | **Implemented** | **DA:** TROMMEHVIRVEL, TAK! Vælg aftenens drama — jeg tager glimmeret med. <br>**EN:** DRUMROLL PLEASE! Pick tonight's drama — I'll bring the sparkle. |
| `party/<loc>/host/setupIntro` | `/quizzes/[slug]/setup` | Cheeky backstage host | **Implemented** | **DA:** Smid holdene på, skat, så tester vi de lækre højtalere! <br>**EN:** Drop in your teams, honey, and let's test those gorgeous speakers! |
| `party/<loc>/host/soundCheck` | Setup voice check & audition | Crisp, booming, delighted | **Implemented** | **DA:** TROMMEHVIRVEL, TAK! Åh søde, de højtalere synger jo! <br>**EN:** DRUMROLL PLEASE! Oh honey, those speakers are singing! |
| `party/<loc>/host/curtainUp` | Setup confirm (preview quizzes) | Dramatic crescendo | **Implemented** | **DA:** Giv mig lidt drama! I var fabelagtige, skat — tæppet går! <br>**EN:** Give me a little drama! You were fabulous, darling — curtain up! |
| `party/<loc>/host/auditionLine` | `/henriks` — Intro button | Flamboyant, inviting | **Implemented** | **DA:** JA, SKAT! Klar til glimmer, kant og helt vilde gæt? <br>**EN:** YES DARLING! Ready for glitter, sass, and outrageous guesses? |
| `party/<loc>/host/roundIntro` | `/henriks` — Round button | Theatrical tease | **Implemented** | **DA:** Ret på håret, skattebasser — næste akt bliver vild! <br>**EN:** Fix your hair, darlings — the next act is fierce! |
| `party/<loc>/host/thinkingTime` | `/henriks` — Thinking button | Bouncy, winking, playful | **Implemented** | **DA:** Dans mens I tænker — glimmer styrker hukommelsen! <br>**EN:** Shimmy while you think — sparkles improve memory! |
| `party/<loc>/host/correctAnswer` | `/henriks` — Correct! button | Triumphant celebration | **Implemented** | **DA:** JA, SKAT! I var fabelagtige — buk jer lige! <br>**EN:** YES DARLING! You were fabulous — take a bow! |
| `party/<loc>/host/wrongAnswer` | `/henriks` — Wrong button | Dryly amused, affectionate sass | **Implemented** | **DA:** Nå, det var da... interessant. Elsker stadig energien, skat! <br>**EN:** Well, that was... interesting. Still love the energy, honey! |
| `party/<loc>/host/timeUp` | Quiz timer reaches `0s` | Urgent, playful gavel drop | **Implemented** | **DA:** Tiden er gået, skat! Kuglepennene ned — klar til afsløringen? <br>**EN:** Time's up, darling! Pens down — ready for the reveal? |
| `party/<loc>/host/unmute` | Unmute replay | Triumphant return | Optional (wired on replay) | **DA:** OG JEG ER TILBAGE, skat! <br>**EN:** AND I'M BACK, darling! |
| `party/<loc>/host/mute` | Mute button | Cheeky gasp | Optional (caption-only) | **DA:** Åh søde, muter du mig? Modigt valg. <br>**EN:** Oh honey, muting me? Brave choice. |
| `party/<loc>/host/languageSwitched` | Language switcher | Smooth pivot | **Needs implementation** (optional) | **DA:** Fuld glamour på dansk i aften, skat! <br>**EN:** Serving full glamour in English tonight, darling! |

---

## 2. Quiz Intro, Round Intros & Round Summaries (`party/<locale>/the-friday-regular/*`)

| clipKey (`<loc>` = `da` / `en`) | Ref | Delivery Style | Status |
| :--- | :--- | :--- | :--- |
| `party/<loc>/the-friday-regular/intro` | Quiz start screen | Grand opening announcer | **Implemented** |
| `party/<loc>/the-friday-regular/r1-intro` | Round 1 intro | High-energy curtain raiser | **Implemented** |
| `party/<loc>/the-friday-regular/r1-summary` | After Round 1 | Warm mid-show check-in | **Implemented** |
| `party/<loc>/the-friday-regular/r2-intro` | Round 2 intro | Glamorous Nordic pride | **Implemented** |
| `party/<loc>/the-friday-regular/r2-summary` | After Round 2 | Playful suspense | **Implemented** |
| `party/<loc>/the-friday-regular/r3-intro` | Round 3 intro | Star-struck cinema diva | **Implemented** |
| `party/<loc>/the-friday-regular/r3-summary` | After Round 3 | Rising finale tension | **Implemented** |
| `party/<loc>/the-friday-regular/r4-intro` | Round 4 intro | Drumroll grand finale | **Implemented** |
| `party/<loc>/the-friday-regular/final` | Final podium / closing | Standing ovation, joyful warmth | **Needs implementation** *(replaces dynamic team-name TTS if desired)* |

---

## 3. Question Prompt & Reveal Clips — All 32 Questions

Every question uses **2 wired clipKeys**:
- `party/<loc>/the-friday-regular/<id>-prompt` — Question + options (A/B/C/D for multiple choice).
- `party/<loc>/the-friday-regular/<id>-reveal` — Correct answer + *(optional recommended explanation)* + Party Henrik's unique reaction.

| Round | Q# | ID | Format | Answer (DA / EN) | Mood / Style | Prompt Key | Reveal Key | Status |
| :---: | :---: | :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| R1 | 1 | `fr-q01` | MC | Indien / India | Spicy opener (`amused`) | `fr-q01-prompt` | `fr-q01-reveal` | **Implemented** |
| R1 | 2 | `fr-q02` | T/F | Sandt / True | Shocked gasp (`skeptical`) | `fr-q02-prompt` | `fr-q02-reveal` | **Implemented** |
| R1 | 3 | `fr-q03` | MC | Au / Au | Proud sparkle (`impressed`) | `fr-q03-prompt` | `fr-q03-reveal` | **Implemented** |
| R1 | 4 | `fr-q04` | Open | Canberra / Canberra | Knowing wink (`amused`) | `fr-q04-prompt` | `fr-q04-reveal` | **Implemented** |
| R1 | 5 | `fr-q05` | MC | Michelangelo | Admiring sass (`impressed`) | `fr-q05-prompt` | `fr-q05-reveal` | **Implemented** |
| R1 | 6 | `fr-q06` | T/F | Sandt / True | Cheeky grin (`amused`) | `fr-q06-prompt` | `fr-q06-reveal` | **Implemented** |
| R1 | 7 | `fr-q07` | MC | Sushi / Sushi | Warm charm (`welcoming`) | `fr-q07-prompt` | `fr-q07-reveal` | **Implemented** |
| R1 | 8 | `fr-q08` | Open | Amazonfloden / Amazon River | Upbeat R1 wrap (`impressed`) | `fr-q08-prompt` | `fr-q08-reveal` | **Implemented** |
| R2 | 9 | `fr-q09` | MC | 2000 (1. juli / July 1) | Dramatic nod (`welcoming`) | `fr-q09-prompt` | `fr-q09-reveal` | **Implemented** |
| R2 | 10 | `fr-q10` | Open | H.C. Andersen / Hans Christian Andersen | Mock shock (`skeptical`) | `fr-q10-prompt` | `fr-q10-reveal` | **Implemented** |
| R2 | 11 | `fr-q11` | T/F | Sandt / True | Playful respect (`amused`) | `fr-q11-prompt` | `fr-q11-reveal` | **Implemented** |
| R2 | 12 | `fr-q12` | MC | Billund / Billund | Cheeky laugh (`amused`) | `fr-q12-prompt` | `fr-q12-reveal` | **Implemented** |
| R2 | 13 | `fr-q13` | MC | Sverige & Irland / Sweden & Ireland | Eurovision hype (`impressed`) | `fr-q13-prompt` | `fr-q13-reveal` | **Implemented** |
| R2 | 14 | `fr-q14` | Open | Galdhøpiggen | Warm generous (`welcoming`) | `fr-q14-prompt` | `fr-q14-reveal` | **Implemented** |
| R2 | 15 | `fr-q15` | T/F | Sandt / True | Diva admiration (`impressed`) | `fr-q15-prompt` | `fr-q15-reveal` | **Implemented** |
| R2 | 16 | `fr-q16` | MC | Tivoli / Tivoli Gardens | Teasing trap (`amused`) | `fr-q16-prompt` | `fr-q16-reveal` | **Implemented** |
| R3 | 17 | `fr-q17` | MC | Dancing Queen | Joyful sing-along (`impressed`) | `fr-q17-prompt` | `fr-q17-reveal` | **Implemented** |
| R3 | 18 | `fr-q18` | Open | Forrest Gump | Warm nostalgia (`amused`) | `fr-q18-prompt` | `fr-q18-reveal` | **Implemented** |
| R3 | 19 | `fr-q19` | T/F | Sandt / True | Grand applause (`impressed`) | `fr-q19-prompt` | `fr-q19-reveal` | **Implemented** |
| R3 | 20 | `fr-q20` | MC | Druk / Another Round | Proud cheer (`impressed`) | `fr-q20-prompt` | `fr-q20-reveal` | **Implemented** |
| R3 | 21 | `fr-q21` | MC | Central Perk | Chandler wink (`amused`) | `fr-q21-prompt` | `fr-q21-reveal` | **Implemented** |
| R3 | 22 | `fr-q22` | Open | Queen / Queen | Regal reverence (`impressed`) | `fr-q22-prompt` | `fr-q22-reveal` | **Implemented** |
| R3 | 23 | `fr-q23` | T/F | Sandt / True | Smooth transition (`welcoming`) | `fr-q23-prompt` | `fr-q23-reveal` | **Implemented** |
| R3 | 24 | `fr-q24` | MC | Taylor Swift | Playful eye-roll (`skeptical`) | `fr-q24-prompt` | `fr-q24-reveal` | **Implemented** |
| R4 | 25 | `fr-q25` | Number | 330 meter / 330 metres | Flirty wink (`amused`) | `fr-q25-prompt` | `fr-q25-reveal` | **Implemented** |
| R4 | 26 | `fr-q26` | Number | 88 tangenter / 88 keys | Bright applause (`impressed`) | `fr-q26-prompt` | `fr-q26-reveal` | **Implemented** |
| R4 | 27 | `fr-q27` | Number | 206 knogler / 206 bones | Warm host note (`welcoming`) | `fr-q27-prompt` | `fr-q27-reveal` | **Implemented** |
| R4 | 28 | `fr-q28` | Number | 1912 / 1912 | Dramatic opinion (`skeptical`) | `fr-q28-prompt` | `fr-q28-reveal` | **Implemented** |
| R4 | 29 | `fr-q29` | Number | 1.440 minutter / 1,440 minutes | Playful tease (`amused`) | `fr-q29-prompt` | `fr-q29-reveal` | **Implemented** |
| R4 | 30 | `fr-q30` | Open | Mars / Mars | Calm focus (`welcoming`) | `fr-q30-prompt` | `fr-q30-reveal` | **Implemented** |
| R4 | 31 | `fr-q31` | Number | 42 km (42,195 km) | Self-deprecating laugh (`amused`) | `fr-q31-prompt` | `fr-q31-reveal` | **Implemented** |
| R4 | 32 | `fr-q32` | Number | 180 grader / 180 degrees | Grand finale crescendo (`impressed`) | `fr-q32-prompt` | `fr-q32-reveal` | **Implemented** |

> Full verbatim Danish and English scripts are in:
> - [`party-henrik-production-script-da.md`](./party-henrik-production-script-da.md)
> - [`party-henrik-production-script-en.md`](./party-henrik-production-script-en.md)
> - Generation & export workflow: [`party-henrik-production-guide.md`](./party-henrik-production-guide.md)
