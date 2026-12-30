# Party Henrik — English Production Script (`en`)

> **Voice:** Jerry B. – Announcer & Broadcast Voice (ElevenLabs)  
> **Model:** Eleven v4  
> **Language:** English (`en`)  
> **Quiz:** Friday Night Fever (`the-friday-regular`)  
> **File path:** `/public/audio/party/en/...`

**How to use this script:**  
Paste each line block straight into ElevenLabs. Notes in parentheses below a line are optional pronunciation hints if a take sounds awkward.

---

## Part 1 — Host, Setup, Audition & Timer (`party/en/host/`)

### `party/en/host/greeting` — File: `host/greeting.mp3`
> YES DARLING! Pour yourself something fizzy — it's showtime!

### `party/en/host/libraryIntro` — File: `host/libraryIntro.mp3`
> DRUMROLL PLEASE! Pick tonight's drama — I'll bring the sparkle.

### `party/en/host/setupIntro` — File: `host/setupIntro.mp3`
> Drop in your teams, honey, and let's test those gorgeous speakers!

### `party/en/host/soundCheck` — File: `host/soundCheck.mp3`
> DRUMROLL PLEASE! Oh honey, those speakers are singing!

### `party/en/host/curtainUp` — File: `host/curtainUp.mp3`
> Give me a little drama! You were fabulous, darling — curtain up!

### `party/en/host/auditionLine` — File: `host/auditionLine.mp3`
> YES DARLING! Ready for glitter, sass, and outrageous guesses?

### `party/en/host/roundIntro` — File: `host/roundIntro.mp3`
> Fix your hair, darlings — the next act is fierce!

### `party/en/host/thinkingTime` — File: `host/thinkingTime.mp3`
> Shimmy while you think — sparkles improve memory!

### `party/en/host/correctAnswer` — File: `host/correctAnswer.mp3`
> YES DARLING! You were fabulous — take a bow!

### `party/en/host/wrongAnswer` — File: `host/wrongAnswer.mp3`
> Well, that was... interesting. Still love the energy, honey!

### `party/en/host/timeUp` — File: `host/timeUp.mp3`
> Time's up, darling! Pens down — ready for the reveal?

### Optional (skip to save credits)
- `party/en/host/unmute`: `AND I'M BACK, darling!`
- `party/en/host/mute`: `Oh honey, muting me? Brave choice.`
- `party/en/host/languageSwitched` *(not yet wired in code)*: `Serving full glamour in English tonight, darling!`

---

## Part 2 — Quiz Intro, Round Intros & Summaries (`party/en/the-friday-regular/`)

### `party/en/the-friday-regular/intro` — File: `the-friday-regular/intro.mp3`
> YES DARLING! Welcome to Friday Night Fever! Grab your drinks, sharpen your pens, and give me a little drama — we have four fabulous rounds and thirty-two delicious questions!

### `party/en/the-friday-regular/r1-intro` — File: `the-friday-regular/r1-intro.mp3`
> Round one, darlings! Warm-Up With Attitude! Show me you actually read something other than group chats this week!

### `party/en/the-friday-regular/r1-summary` — File: `the-friday-regular/r1-summary.mp3`
> Round 1 is in the books, darling! Let's check the scoreboard before the next round of drama!

### `party/en/the-friday-regular/r2-intro` — File: `the-friday-regular/r2-intro.mp3`
> Oh honey, round two is pure Nordic glamour! Bridges, Vikings, legends, and pastries — bring your A-game!

### `party/en/the-friday-regular/r2-summary` — File: `the-friday-regular/r2-summary.mp3`
> Round 2 is in the books, darling! Let's check the scoreboard before the next round of drama!

### `party/en/the-friday-regular/r3-intro` — File: `the-friday-regular/r3-intro.mp3`
> YES DARLING, my favourite act! Lights down, drama up — it's Pop, Cinema and Iconics!

### `party/en/the-friday-regular/r3-summary` — File: `the-friday-regular/r3-summary.mp3`
> Round 3 is in the books, darling! Let's check the scoreboard before the next round of drama!

### `party/en/the-friday-regular/r4-intro` — File: `the-friday-regular/r4-intro.mp3`
> DRUMROLL PLEASE! It's the Grand Finale, darling! Numbers, nerves, and glory on the line — let's make it unforgettable!

### `party/en/the-friday-regular/final` *(proposed — needs wiring in code)*
> DRUMROLL PLEASE! What an unforgettable night, darlings! Give a massive round of applause to tonight's champions — you were all absolutely fabulous!

---

## Part 3 — Round 1: Warm-Up With Attitude (8 questions = 16 clips)

### `fr-q01-prompt`
> Which country is home to the world's largest population by 2024 UN estimates? A: China. B: India. C: United States. D: Indonesia.

### `fr-q01-reveal`
> The correct answer is: India. India overtook China in 2023 to become the world's most populous country, passing 1.4 billion inhabitants. Ooh, starting spicy! China held that crown for decades — plot twist!

### `fr-q02-prompt`
> True or False: Bananas are botanically classified as berries, while strawberries are not.

### `fr-q02-reveal`
> The correct answer is: True. Botanically a berry develops from a single flower ovary — so bananas, grapes, and even avocados count, while strawberries are accessory fruits. I simply cannot believe what I'm seeing — the strawberry has been lying to us our whole lives!

### `fr-q03-prompt`
> What is the chemical symbol for gold on the periodic table? A: Gd. B: Ag. C: Au. D: Go.  
*(Hint: spell `G D`, `A G`, `A U`, `G O` if read as words.)*

### `fr-q03-reveal`
> The correct answer is: Au. Au comes from the Latin word aurum, meaning shining dawn. Ag is silver. My favourite element, obviously — shiny, dramatic, and worth every penny!  
*(Hint: `A-U`, `A-G`.)*

### `fr-q04-prompt`
> Which city is the capital of Australia?

### `fr-q04-reveal`
> The correct answer is: Canberra. Canberra was purpose-built as a compromise between rivals Sydney and Melbourne and became the capital in 1913. Hands up if someone wrote Sydney! Oh honey, classic trap.

### `fr-q05-prompt`
> Which painter created the iconic ceiling frescoes of the Sistine Chapel in Vatican City? A: Leonardo da Vinci. B: Michelangelo. C: Raphael. D: Botticelli.

### `fr-q05-reveal`
> The correct answer is: Michelangelo. Michelangelo painted the ceiling between 1508 and 1512 while standing on wooden scaffolding, despite famously insisting he was a sculptor, not a painter. Complaining about a project and still delivering a masterpiece? Iconic behaviour.

### `fr-q06-prompt`
> True or False: An octopus has three hearts.

### `fr-q06-reveal`
> The correct answer is: True. Two branchial hearts pump blood through the gills, while a third systemic heart pumps blood to the rest of the body. Three hearts and still better at multitasking than half of this room!

### `fr-q07-prompt`
> Which Japanese dish takes its name from the phrase vinegared rice, not raw fish? A: Sashimi. B: Tempura. C: Sushi. D: Ramen.

### `fr-q07-reveal`
> The correct answer is: Sushi. Sushi refers specifically to the seasoned vinegared rice. Sashimi is the term for thinly sliced raw fish or meat served on its own. Consider yourselves officially educated before the next takeaway order!

### `fr-q08-prompt`
> What is the longest river flowing through mainland South America?

### `fr-q08-reveal`
> The correct answer is: Amazon River. Stretching roughly 6,400 kilometres, the Amazon carries more water than the next seven largest rivers in the world combined. Round one complete! Check your scores and hydrate, darlings.

---

## Part 4 — Round 2: Nordic Charm & Quirks (8 questions = 16 clips)

### `fr-q09-prompt`
> Which year did the Øresund Bridge officially open between Denmark and Sweden? A: 1998. B: 2000. C: 2002. D: 2004.

### `fr-q09-reveal`
> The correct answer is: 2000, July 1. The Øresund Bridge opened on 1 July 2000, inaugurated by Denmark's Queen Margrethe the Second and Sweden's King Carl the Sixteenth Gustaf. July 2000! And ever since, crossing to Sweden has been gloriously dramatic — ask any crime show.  
*(Hint: check pronunciation of `Øresund` and `Margrethe`.)*

### `fr-q10-prompt`
> Which Danish fairy-tale author wrote The Ugly Duckling and The Little Mermaid?

### `fr-q10-reveal`
> The correct answer is: Hans Christian Andersen. Born in Odense in 1805, his fairy tales have been translated into more than 125 languages. If nobody got that one, I am calling security!

### `fr-q11-prompt`
> True or False: Finland is officially nicknamed The Land of a Thousand Lakes, though it actually has over 100,000 lakes.

### `fr-q11-reveal`
> The correct answer is: True. Finland has roughly 188,000 lakes larger than 500 square metres. A tiny bit modest, Finland — I respect the understated drama!

### `fr-q12-prompt`
> In which Danish town was the LEGO Group founded in 1932? A: Aarhus. B: Billund. C: Esbjerg. D: Kolding.

### `fr-q12-reveal`
> The correct answer is: Billund. Carpenter Ole Kirk Christiansen started making wooden toys in Billund; the name comes from the Danish words leg godt — play well. Step on one barefoot and you'll discover a whole new vocabulary!

### `fr-q13-prompt`
> Which two countries share the record for winning the Eurovision Song Contest the most times, tied at 7 victories as of 2024? A: Sweden and Ireland. B: Sweden and Denmark. C: Norway and Italy. D: France and Ireland.

### `fr-q13-reveal`
> The correct answer is: Sweden and Ireland. Loreen's 2023 victory with Tattoo gave Sweden its seventh win, tying Ireland's long-standing record of seven crowns. DRUMROLL PLEASE for the most fabulous rivalry in Europe! Seven crowns each!

### `fr-q14-prompt`
> What is the name of Norway's highest mountain peak?

### `fr-q14-reveal`
> The correct answer is: Galdhøpiggen. Located in the Jotunheimen range, Galdhøpiggen rises to 2,469 metres above sea level. Points if you got close to spelling it — I'm generous like that!  
*(Hint: verify `Galdhøpiggen` and `Jotunheimen`.)*

### `fr-q15-prompt`
> True or False: Greenland is the world's largest island that is not a continent.

### `fr-q15-reveal`
> The correct answer is: True. Covering over 2.1 million square kilometres, Greenland is nearly three times the size of New Guinea, the second-largest island. Big, icy, breathtaking — basically a diva in geography form.

### `fr-q16-prompt`
> Which famous Copenhagen amusement park opened in 1843, making it one of the world's oldest still operating? A: Bakken. B: Tivoli Gardens. C: Liseberg. D: Djurs Sommerland.

### `fr-q16-reveal`
> The correct answer is: Tivoli Gardens. Tivoli opened on 15 August 1843 and famously inspired Walt Disney. Bakken, from 1583, is even older — that's why the question says 1843! Did Bakken tempt anyone? Oh honey, always read the year!

---

## Part 5 — Round 3: Pop, Cinema & Iconics (8 questions = 16 clips)

### `fr-q17-prompt`
> Which ABBA hit begins with the lyric: You can dance, you can jive, having the time of your life? A: Mamma Mia. B: Waterloo. C: Dancing Queen. D: Gimme! Gimme! Gimme!

### `fr-q17-reveal`
> The correct answer is: Dancing Queen. Released in 1976, Dancing Queen became ABBA's only US Billboard Hot 100 number-one single. No singing at the tables — wait, actually, ALWAYS sing ABBA!

### `fr-q18-prompt`
> Which 1994 film stars Tom Hanks as a man waiting on a bench telling strangers: Life was like a box of chocolates?

### `fr-q18-reveal`
> The correct answer is: Forrest Gump. Forrest Gump won six Academy Awards, including Best Picture, Best Director, and Best Actor. A classic — and frankly, I never say no to a box of chocolates either.

### `fr-q19-prompt`
> True or False: Michael Jackson's Thriller from 1982 remains the best-selling album of all time.

### `fr-q19-reveal`
> The correct answer is: True. Estimates place worldwide sales at roughly 70 million copies, far ahead of every other studio album. Seventy million copies! Now THAT is what I call an album launch.

### `fr-q20-prompt`
> Which Danish film won the 2021 Oscar for Best International Feature Film? A: The Hunt. B: Another Round. C: Riders of Justice. D: Queen of Hearts.

### `fr-q20-reveal`
> The correct answer is: Another Round — Druk! Directed by Thomas Vinterberg and starring Mads Mikkelsen, Another Round swept awards worldwide and featured that unforgettable final dance. If Mads can dance on the harbour, you can celebrate that point!

### `fr-q21-prompt`
> What is the name of the fictional coffee shop where the six main characters hang out in Friends? A: Java Joe's. B: Central Perk. C: Bean Scene. D: Monk's Café.

### `fr-q21-reveal`
> The correct answer is: Central Perk. Central Perk featured the iconic orange couch in Greenwich Village. Monk's Café was the diner in Seinfeld. Could that question BE any easier? Hopefully everyone nailed it!

### `fr-q22-prompt`
> Which British band released the landmark 1975 rock-opera single Bohemian Rhapsody?

### `fr-q22-reveal`
> The correct answer is: Queen. Written by Freddie Mercury, Bohemian Rhapsody famously broke radio rules with a nearly six-minute runtime and zero traditional chorus. Freddie forever, darlings! Pure theatrical perfection.

### `fr-q23-prompt`
> True or False: The famous I'll be back line was spoken by Arnold Schwarzenegger in The Terminator from 1984.

### `fr-q23-reveal`
> The correct answer is: True. Arnold originally asked to say I will be back, feeling the contraction sounded unnatural, before James Cameron insisted on the now-iconic delivery. And just like that — we'll be right back with the final question of the round!

### `fr-q24-prompt`
> Which artist swept Album of the Year at the 2024 Grammys, becoming the first person ever to win it four times? A: Beyoncé. B: Taylor Swift. C: Adele. D: Stevie Wonder.

### `fr-q24-reveal`
> The correct answer is: Taylor Swift. Winning for Midnights made Taylor Swift the first artist with four Album of the Year Grammys, passing Frank Sinatra, Stevie Wonder, and Paul Simon. Four Grammys! I can barely get four tables to stop whispering during clues!

---

## Part 6 — Round 4: Big Numbers, Big Finish (8 questions = 16 clips)

### `fr-q25-prompt`
> How tall is the Eiffel Tower in Paris, to the tip of the antenna as of 2022?

### `fr-q25-reveal`
> The correct answer is: 330 metres. A new radio antenna added by helicopter in March 2022 raised the Eiffel Tower's height from 324 metres to 330 metres. Tall, dramatic, and glowing at night — remind you of anyone?

### `fr-q26-prompt`
> How many keys are on a standard full-size modern piano?

### `fr-q26-reveal`
> The correct answer is: 88 keys. A standard piano has 52 white keys and 36 black keys, totaling 88 keys spanning just over seven octaves. Eighty-eight! Point to whoever actually nailed it exactly!

### `fr-q27-prompt`
> How many bones are in the average adult human body?

### `fr-q27-reveal`
> The correct answer is: 206 bones. Babies are born with around 270 soft bones, many of which fuse together during childhood to leave 206 in adulthood. Give the point to the closest team — or exact if someone's secretly a doctor!

### `fr-q28-prompt`
> In what year did the Titanic sink in the North Atlantic?

### `fr-q28-reveal`
> The correct answer is: 1912. RMS Titanic struck an iceberg on the night of 14 April 1912 and sank in the early hours of 15 April. 1912 — and yes, I still believe there was room on that door!

### `fr-q29-prompt`
> How many minutes are in a full 24-hour day?

### `fr-q29-reveal`
> The correct answer is: 1,440 minutes. 24 hours times 60 minutes equals 1,440 minutes — hopefully spent doing better things than arguing over quiz answers! Mental math after a drink? Brave, honey, very brave!

### `fr-q30-prompt`
> Which planet in our solar system is known as the Red Planet?

### `fr-q30-reveal`
> The correct answer is: Mars. Mars gets its rusty red appearance from iron oxide covering much of its surface. A breather before the last two big swings — don't slip now!

### `fr-q31-prompt`
> Roughly how long is a standard Olympic marathon race in kilometres, rounded to the nearest whole kilometre?

### `fr-q31-reveal`
> The correct answer is: 42 kilometres. The official distance is 42.195 kilometres, famously standardized at the 1908 London Olympics so the race finished in front of the Royal Box. Forty-two kilometres! I get winded walking to the bar!

### `fr-q32-prompt`
> Final question! How many degrees are in the interior angles of a triangle combined?

### `fr-q32-reveal`
> The correct answer is: 180 degrees. In flat Euclidean geometry, the three interior angles of every triangle always add up to exactly 180 degrees. Pens down, darlings! Tally those final points — it is time to crown our champions!
