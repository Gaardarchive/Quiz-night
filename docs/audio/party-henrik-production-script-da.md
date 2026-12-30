# Party Henrik — Dansk Produktionsmanuskript (`da`)

> **Stemme:** Jerry B. – Announcer & Broadcast Voice (ElevenLabs)  
> **Model:** Eleven v4  
> **Sprog:** Dansk (`da`)  
> **Quiz:** Fredagsstamgæsten (`the-friday-regular`)  
> **Filsti:** `/public/audio/party/da/...`

**Sådan bruger du manuskriptet:**  
Kopiér teksten i hver blok direkte ind i ElevenLabs. Udtalehints i parentes under en blok er *kun* hjælp til dig, hvis en enkelt linje lyder mærkelig i første take.

---

## Del 1 — Vært, opsætning, audition & timer (`party/da/host/`)

### `party/da/host/greeting` — Fil: `host/greeting.mp3`
> JA, SKAT! Hæld noget med bobler op — nu er det showtime!

### `party/da/host/libraryIntro` — Fil: `host/libraryIntro.mp3`
> TROMMEHVIRVEL, TAK! Vælg aftenens drama — jeg tager glimmeret med.

### `party/da/host/setupIntro` — Fil: `host/setupIntro.mp3`
> Smid holdene på, skat, så tester vi de lækre højtalere!

### `party/da/host/soundCheck` — Fil: `host/soundCheck.mp3`
> TROMMEHVIRVEL, TAK! Åh søde, de højtalere synger jo!

### `party/da/host/curtainUp` — Fil: `host/curtainUp.mp3`
> Giv mig lidt drama! I var fabelagtige, skat — tæppet går!

### `party/da/host/auditionLine` — Fil: `host/auditionLine.mp3`
> JA, SKAT! Klar til glimmer, kant og helt vilde gæt?

### `party/da/host/roundIntro` — Fil: `host/roundIntro.mp3`
> Ret på håret, skattebasser — næste akt bliver vild!

### `party/da/host/thinkingTime` — Fil: `host/thinkingTime.mp3`
> Dans mens I tænker — glimmer styrker hukommelsen!

### `party/da/host/correctAnswer` — Fil: `host/correctAnswer.mp3`
> JA, SKAT! I var fabelagtige — buk jer lige!

### `party/da/host/wrongAnswer` — Fil: `host/wrongAnswer.mp3`
> Nå, det var da... interessant. Elsker stadig energien, skat!

### `party/da/host/timeUp` — Fil: `host/timeUp.mp3`
> Tiden er gået, skat! Kuglepennene ned — klar til afsløringen?

### Valgfrie (kan springes over for at spare credits)
- `party/da/host/unmute`: `OG JEG ER TILBAGE, skat!`
- `party/da/host/mute`: `Åh søde, muter du mig? Modigt valg.`
- `party/da/host/languageSwitched` *(ikke koblet i kode endnu)*: `Fuld glamour på dansk i aften, skat!`

---

## Del 2 — Quizintro, rundeintroer & opsummeringer (`party/da/the-friday-regular/`)

### `party/da/the-friday-regular/intro` — Fil: `the-friday-regular/intro.mp3`
> JA, SKAT! Velkommen til Fredagsstamgæsten! Grib drinksene, gør kuglepennene klar, og giv mig lidt drama — vi har fire fabelagtige runder og toogtredive skønne spørgsmål!

### `party/da/the-friday-regular/r1-intro` — Fil: `the-friday-regular/r1-intro.mp3`
> Runde et, skattebasser! Opvarmning Med Attitude! Vis mig, at I faktisk har læst andet end gruppechats i denne uge!

### `party/da/the-friday-regular/r1-summary` — Fil: `the-friday-regular/r1-summary.mp3`
> Runde 1 er klaret, skat! Lad os lige tjekke stillingen, før vi fortsætter dramaet!

### `party/da/the-friday-regular/r2-intro` — Fil: `the-friday-regular/r2-intro.mp3`
> Åh søde, runde to er ren nordisk glamour! Broer, vikinger, legender og kage — på med vinderhatten!

### `party/da/the-friday-regular/r2-summary` — Fil: `the-friday-regular/r2-summary.mp3`
> Runde 2 er klaret, skat! Lad os lige tjekke stillingen, før vi fortsætter dramaet!

### `party/da/the-friday-regular/r3-intro` — Fil: `the-friday-regular/r3-intro.mp3`
> JA, SKAT, min yndlingsakt! Dæmp lyset og skru op for dramaet — tid til Pop, Film og Ikoner!

### `party/da/the-friday-regular/r3-summary` — Fil: `the-friday-regular/r3-summary.mp3`
> Runde 3 er klaret, skat! Lad os lige tjekke stillingen, før vi fortsætter dramaet!

### `party/da/the-friday-regular/r4-intro` — Fil: `the-friday-regular/r4-intro.mp3`
> TROMMEHVIRVEL, TAK! Det er Den Store Finale, skat! Tal, nerver og ære på spil — nu afgøres det!

### `party/da/the-friday-regular/final` *(foreslået — mangler kobling i kode)*
> TROMMEHVIRVEL, TAK! Sikke en forrygende aften, skattebasser! Giv et kæmpe bifald til aftenens vindere — I var helt igennem fabelagtige!

---

## Del 3 — Runde 1: Opvarmning Med Attitude (8 spørgsmål = 16 klip)

### `fr-q01-prompt`
> Hvilket land har verdens største befolkning ifølge FN's opgørelse for 2024? A: Kina. B: Indien. C: USA. D: Indonesien.

### `fr-q01-reveal`
> Det rigtige svar er: Indien. Indien overhalede Kina i 2023 og blev verdens folkerigeste land med over 1,4 milliarder indbyggere. Uha, vi lægger skarpt ud! Kina sad på tronen i årtier — plot twist!  
*(Udtalehint hvis nødvendigt: `FN's` → `ef-ens`, `1,4` → `en komma fire`, `2024` → `totusind og fireogtyve`.)*

### `fr-q02-prompt`
> Sandt eller falsk: Bananer er botanisk set bær, mens jordbær ikke er det.

### `fr-q02-reveal`
> Det rigtige svar er: Sandt. Et bær udvikles fra én frugtknude — så bananer, druer og avocadoer tæller, mens jordbær faktisk er en falsk frugt. Jeg kan simpelthen ikke tro mine egne øjne — jordbærret har løjet for os hele livet!

### `fr-q03-prompt`
> Hvad er det kemiske symbol for guld i det periodiske system? A: Gd. B: Ag. C: Au. D: Go.  
*(Udtalehint: skriv `A, G` / `A, U` / `G, D` / `G, O` hvis modellen læser dem som ord.)*

### `fr-q03-reveal`
> Det rigtige svar er: Au. Au stammer fra det latinske ord aurum, der betyder lysende daggry. Ag er sølv. Mit yndlingsgrundstof, selvfølgelig — skinnende, dramatisk og alle pengene værd!  
*(Udtalehint: `Au` → `A-u`, `Ag` → `A-g`.)*

### `fr-q04-prompt`
> Hvilken by er Australiens hovedstad?

### `fr-q04-reveal`
> Det rigtige svar er: Canberra. Canberra blev bygget som et kompromis mellem rivalerne Sydney og Melbourne og blev hovedstad i 1913. Hænderne op hvis nogen skrev Sydney! Åh søde, klassisk fælde.

### `fr-q05-prompt`
> Hvilken kunstner malede det berømte loft i Det Sixtinske Kapel i Vatikanet? A: Leonardo da Vinci. B: Michelangelo. C: Rafael. D: Botticelli.

### `fr-q05-reveal`
> Det rigtige svar er: Michelangelo. Michelangelo malede loftet fra 1508 til 1512 stående på et træstillads — selvom han insisterede på, at han var billedhugger, ikke maler. At brokke sig over en opgave og stadig levere et mesterværk? Rent ikonisk.

### `fr-q06-prompt`
> Sandt eller falsk: En blæksprutte har tre hjerter.

### `fr-q06-reveal`
> Det rigtige svar er: Sandt. To hjerter pumper blod gennem gællerne, mens et tredje hjerte pumper blod rundt i resten af kroppen. Tre hjerter og stadig bedre til multitasking end halvdelen af rummet!

### `fr-q07-prompt`
> Hvilken japansk ret har navn efter eddike-ris — og ikke rå fisk? A: Sashimi. B: Tempura. C: Sushi. D: Ramen.

### `fr-q07-reveal`
> Det rigtige svar er: Sushi. Sushi betyder selve den krydrede eddike-ris. Sashimi er derimod de tyndt skårne skiver rå fisk serveret alene. Så blev I officielt klogere inden næste takeaway-bestilling!

### `fr-q08-prompt`
> Hvad hedder den længste flod i Sydamerika?

### `fr-q08-reveal`
> Det rigtige svar er: Amazonfloden. Med cirka 6.400 kilometer fører Amazonfloden mere vand end de næste syv største floder i verden tilsammen. Runde et er i mål! Tjek pointene og tag en tår, skattebasser.

---

## Del 4 — Runde 2: Nordisk Charme & Særheder (8 spørgsmål = 16 klip)

### `fr-q09-prompt`
> Hvilket år åbnede Øresundsbroen officielt mellem Danmark og Sverige? A: 1998. B: 2000. C: 2002. D: 2004.

### `fr-q09-reveal`
> Det rigtige svar er: 2000, den første juli. Øresundsbroen åbnede 1. juli 2000 og blev indviet af Dronning Margrethe den anden og Kong Carl den sekstende Gustaf. Juli 2000! Og lige siden har turen over Øresund været ren krimidrama.

### `fr-q10-prompt`
> Hvilken dansk forfatter skrev Den grimme ælling og Den lille Havfrue?

### `fr-q10-reveal`
> Det rigtige svar er: H.C. Andersen. H.C. Andersen blev født i Odense i 1805, og hans eventyr er oversat til mere end 125 sprog. Hvis nogen missede den der, ringer jeg efter sikkerhedsvagterne!  
*(Udtalehint: `H.C.` → `Hå Ce`.)*

### `fr-q11-prompt`
> Sandt eller falsk: Finland kaldes De tusind søers land, selvom landet faktisk har over 100.000 søer.

### `fr-q11-reveal`
> Det rigtige svar er: Sandt. Finland har omkring 188.000 søer større end 500 kvadratmeter. Lidt beskedent af Finland — jeg elsker den diskrete drama-stil!

### `fr-q12-prompt`
> I hvilken dansk by blev LEGO grundlagt i 1932? A: Aarhus. B: Billund. C: Esbjerg. D: Kolding.

### `fr-q12-reveal`
> Det rigtige svar er: Billund. Tømreren Ole Kirk Christiansen begyndte at lave trælegetøj i Billund; navnet kommer af leg godt. Træd på én med bare tæer, og du opfinder et helt nyt sprog!

### `fr-q13-prompt`
> Hvilke to lande deler rekorden for flest Eurovision-sejre med hver syv sejre? A: Sverige og Irland. B: Sverige og Danmark. C: Norge og Italien. D: Frankrig og Irland.

### `fr-q13-reveal`
> Det rigtige svar er: Sverige og Irland. Loreens sejr i 2023 med Tattoo sikrede Sverige landets syvende sejr, så de delte rekorden med Irland. TROMMEHVIRVEL, TAK, for Europas mest glamourøse rivalisering! Syv kroner hver!

### `fr-q14-prompt`
> Hvad hedder Norges højeste bjerg?

### `fr-q14-reveal`
> Det rigtige svar er: Galdhøpiggen. Galdhøpiggen ligger i Jotunheimen og rejser sig 2.469 meter over havets overflade. Der gives point for at komme tæt på stavningen — så sød er jeg!  
*(Udtalehint: tjek udtalen af `Galdhøpiggen` og `Jotunheimen` ekstra nøje i audition!)*

### `fr-q15-prompt`
> Sandt eller falsk: Grønland er verdens største ø, der ikke er et kontinent.

### `fr-q15-reveal`
> Det rigtige svar er: Sandt. Med over 2,1 millioner kvadratkilometer er Grønland næsten tre gange så stor som Ny Guinea. Stor, iskold og betagende — nærmest en diva i kortform.

### `fr-q16-prompt`
> Hvilken berømt forlystelsespark i København åbnede i 1843? A: Bakken. B: Tivoli. C: Liseberg. D: Djurs Sommerland.

### `fr-q16-reveal`
> Det rigtige svar er: Tivoli. Tivoli åbnede 15. august 1843 og inspirerede Walt Disney. Bakken fra 1583 er ældre — derfor årstallet 1843! Blev nogen fristet af Bakken? Åh søde, læs altid årstallet!

---

## Del 5 — Runde 3: Pop, Film & Ikoner (8 spørgsmål = 16 klip)

### `fr-q17-prompt`
> Hvilket ABBA-hit har teksten: You can dance, you can jive, having the time of your life? A: Mamma Mia. B: Waterloo. C: Dancing Queen. D: Gimme! Gimme! Gimme!

### `fr-q17-reveal`
> Det rigtige svar er: Dancing Queen. Dancing Queen udkom i 1976 og blev ABBA's eneste nummer et-hit på den amerikanske Billboard Hot 100. Ingen sang ved bordene — vent, nej, syng ALTID med på ABBA!

### `fr-q18-prompt`
> I hvilken film fra 1994 spiller Tom Hanks hovedrollen med replikken: Livet er som en æske chokolade?

### `fr-q18-reveal`
> Det rigtige svar er: Forrest Gump. Forrest Gump vandt seks Oscars, inklusiv Bedste Film, Bedste Instruktør og Bedste Mandlige Hovedrolle. En sand klassiker — og jeg siger altså heller aldrig nej til en æske chokolade.

### `fr-q19-prompt`
> Sandt eller falsk: Michael Jacksons Thriller fra 1982 er stadig verdens bedst sælgende album nogensinde.

### `fr-q19-reveal`
> Det rigtige svar er: Sandt. Det anslås at have solgt omkring 70 millioner eksemplarer på verdensplan. Halvfjerds millioner! DÉT kalder jeg en albumudgivelse.

### `fr-q20-prompt`
> Hvilken dansk film vandt Oscar for Bedste Internationale Film i 2021? A: Jagten. B: Druk. C: Retfærdighedens ryttere. D: Dronningen.

### `fr-q20-reveal`
> Det rigtige svar er: Druk. Instrueret af Thomas Vinterberg med Mads Mikkelsen i hovedrollen — og selvfølgelig den uforglemmelige slutdans. Hvis Mads kan danse på kajen, kan I også fejre det point!

### `fr-q21-prompt`
> Hvad hedder den berømte kaffebar, hvor vennerne hænger ud i serien Friends? A: Java Joe's. B: Central Perk. C: Bean Scene. D: Monk's Café.

### `fr-q21-reveal`
> Det rigtige svar er: Central Perk. Central Perk havde den ikoniske orange sofa i Greenwich Village. Monk's Café var fra Seinfeld. Kunne det spørgsmål VÆRE nemmere? Håber alle fik den!

### `fr-q22-prompt`
> Hvilket britisk band udgav rockklassikeren Bohemian Rhapsody i 1975?

### `fr-q22-reveal`
> Det rigtige svar er: Queen. Skrevet af Freddie Mercury — sangen brød alle radioregler med næsten seks minutters spilletid og intet traditionelt omkvæd. Freddie for evigt, skat! Ren teatralsk perfektion.

### `fr-q23-prompt`
> Sandt eller falsk: Den berømte replik I'll be back blev sagt af Arnold Schwarzenegger i The Terminator fra 1984.

### `fr-q23-reveal`
> Det rigtige svar er: Sandt. Arnold ville først sige I will be back, men instruktør James Cameron holdt fast i den ikoniske udgave. Og lige sådan — videre til rundens allersidste spørgsmål!

### `fr-q24-prompt`
> Hvilken kunstner vandt Album of the Year ved Grammy-uddelingen 2024 og satte rekord med fire sejre? A: Beyoncé. B: Taylor Swift. C: Adele. D: Stevie Wonder.

### `fr-q24-reveal`
> Det rigtige svar er: Taylor Swift. Med Midnights blev Taylor Swift den første til at vinde prisen fire gange — forbi Frank Sinatra, Stevie Wonder og Paul Simon. Fire Grammys! Jeg kan knap få fire borde til at holde op med at hviske!

---

## Del 6 — Runde 4: Store Tal, Stor Finale (8 spørgsmål = 16 klip)

### `fr-q25-prompt`
> Hvor højt er Eiffeltårnet i Paris helt til toppen af antennen, siden 2022?

### `fr-q25-reveal`
> Det rigtige svar er: 330 meter. En ny radioantenne løftet på plads med helikopter i marts 2022 øgede højden fra 324 til 330 meter. Høj, dramatisk og funklende om natten — minder det jer om nogen?

### `fr-q26-prompt`
> Hvor mange tangenter er der på et standard fuldstørrelses klaver?

### `fr-q26-reveal`
> Det rigtige svar er: 88 tangenter. Et standardklaver har 52 hvide og 36 sorte tangenter — i alt 88 tangenter over lidt mere end syv oktaver. Otteogfirs! Et stort point til dem, der ramte lige på!

### `fr-q27-prompt`
> Hvor mange knogler har et voksent menneske i gennemsnit?

### `fr-q27-reveal`
> Det rigtige svar er: 206 knogler. Babyer fødes med omkring 270 knogler, men mange vokser sammen i barndommen til 206 som voksen. Giv pointet til det tætteste hold — medmindre der sidder en læge ved bordet!

### `fr-q28-prompt`
> Hvilket år sank Titanic i Nordatlanten?

### `fr-q28-reveal`
> Det rigtige svar er: 1912. Titanic ramte isbjerget natten til 14. april 1912 og sank tidligt om morgenen 15. april. 1912 — og ja, jeg mener stadig, at der var plads på den dør!

### `fr-q29-prompt`
> Hvor mange minutter er der i et helt døgn på 24 timer?

### `fr-q29-reveal`
> Det rigtige svar er: 1.440 minutter. Fireogtyve timer gange tres minutter giver 1.440 minutter — forhåbentlig brugt klogt! Hovedregning midt i festen? Modigt, skat, meget modigt!  
*(Udtalehint: `1.440` → `et tusind fire hundrede og fyrre`.)*

### `fr-q30-prompt`
> Hvilken planet i vores solsystem kaldes Den Røde Planet?

### `fr-q30-reveal`
> Det rigtige svar er: Mars. Mars får sin rustrøde farve fra jernoxid på størstedelen af overfladen. En lille vejrtrækning inden de sidste to store spørgsmål — hold fokus!

### `fr-q31-prompt`
> Hvor langt er et officielt maratonløb i kilometer, afrundet til nærmeste hele kilometer?

### `fr-q31-reveal`
> Det rigtige svar er: 42 kilometer. Den officielle distance er 42,195 kilometer — fastsat ved OL i London 1908, så løbet sluttede foran den kongelige loge. Toogfyrre kilometer! Jeg bliver forpustet af at gå hen til baren!  
*(Udtalehint: `42,195` → `toogfyrre komma et ni fem`.)*

### `fr-q32-prompt`
> Sidste spørgsmål! Hvor mange grader giver vinkelsummen i en trekant tilsammen?

### `fr-q32-reveal`
> Det rigtige svar er: 180 grader. I almindelig plan geometri giver de tre vinkler i enhver trekant altid præcis 180 grader. Kuglepennene ned, skattebasser! Tæl de sidste point sammen — nu skal vi kåre aftenens mestre!
