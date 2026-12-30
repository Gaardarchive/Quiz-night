import type { PlayableQuiz } from "@/types/quiz";

/**
 * Bravo, Badminton & Brands
 * 4 rounds × (6 + 6 + 6 + 7) = 25 verified bilingual questions.
 */
export const BRAVO_BADMINTON_BRANDS_QUIZ: PlayableQuiz = {
  slug: "bravo-badminton-brands",
  title: {
    en: "Bravo, Badminton & Brands",
    da: "Bravo, Badminton & Brands",
  },
  introLine: {
    en: "Welcome to Bravo, Badminton and Brands! Four rounds, twenty-five questions mixing reality drama, blazing smashes, and iconic logos. Grab your paper and pen!",
    da: "Velkommen til Bravo, Badminton og Brands! Fire runder, femogtyve spørgsmål med reality-drama, hårde smash og ikoniske logoer. Find papir og kuglepen frem!",
  },
  partyIntroLine: {
    en: "YES DARLING! Reality drama, flying feathers, and billion-dollar logos! Four fabulous rounds, twenty-five questions — grab your paper and pen!",
    da: "JA, SKAT! Reality-drama, flyvende fjer og milliardstore logoer! Fire fabelagtige runder, femogtyve spørgsmål — find papir og kuglepen frem!",
  },
  rounds: [
    // =========================================================================
    // ROUND 1 — Bravo & Reality Drama (6 questions)
    // =========================================================================
    {
      id: "bbb-r1",
      number: 1,
      title: {
        en: "Bravo & Reality Drama",
        da: "Bravo & Reality-drama",
      },
      subtitle: {
        en: "Table flips, yachts, and late-night gossip.",
        da: "Bordkast, luksusyachts og sen aften-sladder.",
      },
      introLine: {
        en: "Round one: Bravo and Reality Drama. Six iconic moments from television's juiciest network.",
        da: "Runde et: Bravo og Reality-drama. Seks ikoniske øjeblikke fra TV's mest dramatiske kanal.",
      },
      partyIntroLine: {
        en: "Round one, darlings! Bravo and Reality Drama — bring the champagne and zero chill!",
        da: "Runde et, skattebasser! Bravo og Reality-drama — frem med boblerne og fuldt drama!",
      },
      questions: [
        {
          id: "bbb-q01",
          roundNumber: 1,
          orderInRound: 1,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "Which city kicked off The Real Housewives franchise on Bravo in 2006?",
            da: "Hvilken by startede The Real Housewives-franchisen på Bravo i 2006?",
          },
          options: [
            { id: "a", label: { en: "Beverly Hills", da: "Beverly Hills" } },
            { id: "b", label: { en: "New York City", da: "New York City" } },
            { id: "c", label: { en: "Orange County", da: "Orange County" } },
            { id: "d", label: { en: "Atlanta", da: "Atlanta" } },
          ],
          correctOptionId: "c",
          answerText: { en: "Orange County", da: "Orange County" },
          explanation: {
            en: "The Real Housewives of Orange County premiered on March 21, 2006, launching one of reality TV's biggest franchises.",
            da: "The Real Housewives of Orange County havde premiere den 21. marts 2006 og satte gang i et helt reality-imperium.",
          },
          hostReaction: {
            en: "Where it all began, honey — gated communities and endless drama!",
            da: "Dér det hele begyndte, skat — store porte og uendeligt drama!",
          },
          reactionMood: "impressed",
        },
        {
          id: "bbb-q02",
          roundNumber: 1,
          orderInRound: 2,
          format: "open_answer",
          points: 1,
          prompt: {
            en: "Who hosts Bravo's late-night talk show Watch What Happens Live?",
            da: "Hvem er vært på Bravos late-night talkshow Watch What Happens Live?",
          },
          answerText: { en: "Andy Cohen", da: "Andy Cohen" },
          explanation: {
            en: "Andy Cohen serves as both host and executive producer of the Clubhouse talk show, famous for its reunions and games.",
            da: "Andy Cohen er både vært og executive producer på talkshowet i The Clubhouse — kendt for sine vilde reunions.",
          },
          hostReaction: {
            en: "The king of the Clubhouse himself!",
            da: "Selve kongen af The Clubhouse!",
          },
          reactionMood: "amused",
        },
        {
          id: "bbb-q03",
          roundNumber: 1,
          orderInRound: 3,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "On Vanderpump Rules, what does the restaurant name SUR stand for?",
            da: "Hvad står restaurantnavnet SUR for i Vanderpump Rules?",
          },
          options: [
            {
              id: "a",
              label: {
                en: "Sunset Urban Restaurant",
                da: "Sunset Urban Restaurant",
              },
            },
            {
              id: "b",
              label: {
                en: "Sexy Unique Restaurant",
                da: "Sexy Unique Restaurant",
              },
            },
            {
              id: "c",
              label: {
                en: "Stylish Upscale Lounge",
                da: "Stylish Upscale Lounge",
              },
            },
            {
              id: "d",
              label: {
                en: "Signature Urban Retreat",
                da: "Signature Urban Retreat",
              },
            },
          ],
          correctOptionId: "b",
          answerText: {
            en: "Sexy Unique Restaurant",
            da: "Sexy Unique Restaurant",
          },
          explanation: {
            en: "Co-owned by Lisa Vanderpump in West Hollywood, SUR is the backdrop for most of the show's legendary drama.",
            da: "Restauranten i West Hollywood ejes af Lisa Vanderpump og er kulissen for det meste af seriens drama.",
          },
          hostReaction: {
            en: "Bold name, bolder gossip!",
            da: "Frækt navn — endnu frækkere sladder!",
          },
          reactionMood: "amused",
        },
        {
          id: "bbb-q04",
          roundNumber: 1,
          orderInRound: 4,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "Which Real Housewives of New Jersey star delivered the iconic Season 1 dinner table flip in 2009?",
            da: "Hvilken stjerne fra The Real Housewives of New Jersey leverede det berømte bordkast i sæson 1 i 2009?",
          },
          options: [
            { id: "a", label: { en: "Caroline Manzo", da: "Caroline Manzo" } },
            { id: "b", label: { en: "Danielle Staub", da: "Danielle Staub" } },
            { id: "c", label: { en: "Teresa Giudice", da: "Teresa Giudice" } },
            {
              id: "d",
              label: {
                en: "Jacqueline Laurita",
                da: "Jacqueline Laurita",
              },
            },
          ],
          correctOptionId: "c",
          answerText: { en: "Teresa Giudice", da: "Teresa Giudice" },
          explanation: {
            en: "Teresa Giudice flipped a fully set dinner table in the Season 1 finale, creating one of reality TV's most replayed moments.",
            da: "Teresa Giudice væltede et helt dækket middagsbord i finalen af sæson 1 og skabte et af reality-TV's mest ikoniske klip.",
          },
          hostReaction: {
            en: "Never ruin a perfectly good table setting, darling!",
            da: "Aldrig ødelægge en god borddækning, skat!",
          },
          reactionMood: "disappointed",
        },
        {
          id: "bbb-q05",
          roundNumber: 1,
          orderInRound: 5,
          format: "open_answer",
          points: 1,
          prompt: {
            en: "Who served as the original captain on Bravo's yachting hit Below Deck?",
            da: "Hvem var den originale kaptajn på Bravos yacht-hit Below Deck?",
          },
          answerText: { en: "Captain Lee Rosbach", da: "Captain Lee Rosbach" },
          explanation: {
            en: "Known as the 'Stud of the Sea,' Captain Lee Rosbach captained Below Deck from its 2013 debut through Season 10.",
            da: "Kendt som 'Stud of the Sea' styrede Captain Lee Rosbach serien fra premieren i 2013 og hele ti sæsoner frem.",
          },
          hostReaction: {
            en: "All hands on deck for Captain Lee!",
            da: "Alle mand på dæk for Captain Lee!",
          },
          reactionMood: "impressed",
        },
        {
          id: "bbb-q06",
          roundNumber: 1,
          orderInRound: 6,
          format: "true_false",
          points: 1,
          prompt: {
            en: "True or false: Bravo originally launched in 1980 as a network focused on film and the performing arts.",
            da: "Sandt eller falsk: Bravo startede i 1980 som en kanal med fokus på film og scenekunst.",
          },
          correctBoolean: true,
          answerText: { en: "True", da: "Sandt" },
          explanation: {
            en: "Before becoming a reality TV powerhouse, Bravo launched on December 8, 1980 as the first U.S. channel dedicated to film and performing arts.",
            da: "Før reality-æraen åbnede Bravo den 8. december 1980 som USA's første kanal dedikeret til film og scenekunst.",
          },
          hostReaction: {
            en: "From opera to yacht drama — talk about range!",
            da: "Fra opera til yacht-drama — sikke et spænd!",
          },
          reactionMood: "amused",
        },
      ],
    },

    // =========================================================================
    // ROUND 2 — Badminton & Big Smashes (6 questions)
    // =========================================================================
    {
      id: "bbb-r2",
      number: 2,
      title: {
        en: "Badminton & Big Smashes",
        da: "Badminton & Hårde Smash",
      },
      subtitle: {
        en: "Feathers, gold medals, and blistering speed.",
        da: "Fjerbolde, guldmedaljer og lynhurtige dueller.",
      },
      introLine: {
        en: "Round two: Badminton and Big Smashes. Time to test your court knowledge and Danish pride!",
        da: "Runde to: Badminton og Hårde Smash. Tid til at teste jeres viden om fjerbolde og dansk stolthed!",
      },
      partyIntroLine: {
        en: "Round two, sweethearts! Keep your rackets up and your eyes on the shuttle!",
        da: "Runde to, skattebasser! Op med ketsjeren og øjnene på fjerbolden!",
      },
      questions: [
        {
          id: "bbb-q07",
          roundNumber: 2,
          orderInRound: 1,
          format: "numerical",
          points: 1,
          prompt: {
            en: "Exactly how many feathers are fixed in a regulation feathered badminton shuttlecock?",
            da: "Præcis hvor mange fjer sidder der i en godkendt fjerbold til badminton?",
          },
          correctNumber: 16,
          numberUnit: { en: "feathers", da: "fjer" },
          answerText: { en: "16 feathers", da: "16 fjer" },
          explanation: {
            en: "Under BWF rules, every regulation feathered shuttlecock has exactly 16 feathers measuring 62–70 mm in length.",
            da: "Ifølge BWF's regler skal en godkendt fjerbold have præcis 16 fjer på mellem 62 og 70 mm.",
          },
          hostReaction: {
            en: "Count carefully next time you lose one in the rafters!",
            da: "Tæl efter næste gang én ryger op i spærene!",
          },
          reactionMood: "speaking",
        },
        {
          id: "bbb-q08",
          roundNumber: 2,
          orderInRound: 2,
          format: "open_answer",
          points: 1,
          prompt: {
            en: "Which Danish badminton star won back-to-back Olympic men's singles gold medals in Tokyo 2020 and Paris 2024?",
            da: "Hvilken dansk badmintonstjerne vandt OL-guld i herresingle både i Tokyo 2020 og Paris 2024?",
          },
          answerText: { en: "Viktor Axelsen", da: "Viktor Axelsen" },
          explanation: {
            en: "Viktor Axelsen beat Chen Long in Tokyo and defended his crown against Kunlavut Vitidsarn in Paris — adding to his 2016 Rio bronze.",
            da: "Viktor Axelsen slog Chen Long i Tokyo og forsvarede guldet mod Kunlavut Vitidsarn i Paris — ud over sin bronze fra Rio 2016.",
          },
          hostReaction: {
            en: "Two golds and absolute legend status!",
            da: "To gange guld og ren legendestatus!",
          },
          reactionMood: "impressed",
        },
        {
          id: "bbb-q09",
          roundNumber: 2,
          orderInRound: 3,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "In a standard 21-point badminton game that goes to deuce, what is the maximum winning score (sudden-death cap)?",
            da: "I et klassisk 21-points badmintonsæt, hvad er den maksimale vinderscore (afgørende bold)?",
          },
          options: [
            { id: "a", label: { en: "25 points", da: "25 point" } },
            { id: "b", label: { en: "28 points", da: "28 point" } },
            { id: "c", label: { en: "30 points", da: "30 point" } },
            { id: "d", label: { en: "32 points", da: "32 point" } },
          ],
          correctOptionId: "c",
          answerText: { en: "30 points", da: "30 point" },
          explanation: {
            en: "If a game ties at 29–29, the player who wins the very next rally takes the game 30–29 — no two-point lead required.",
            da: "Står den 29-29, vinder den der tager den næste bold sættet 30-29 — uden krav om to points føring.",
          },
          hostReaction: {
            en: "Talk about a nail-biter finale!",
            da: "Dét kalder jeg en neglebider!",
          },
          reactionMood: "amused",
        },
        {
          id: "bbb-q10",
          roundNumber: 2,
          orderInRound: 4,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "In which year did Denmark become the first European country ever to win the men's Thomas Cup?",
            da: "I hvilket år blev Danmark det første europæiske land nogensinde til at vinde Thomas Cup?",
          },
          options: [
            { id: "a", label: { en: "2012", da: "2012" } },
            { id: "b", label: { en: "2016", da: "2016" } },
            { id: "c", label: { en: "2019", da: "2019" } },
            { id: "d", label: { en: "2022", da: "2022" } },
          ],
          correctOptionId: "b",
          answerText: { en: "2016", da: "2016" },
          explanation: {
            en: "Denmark defeated Indonesia 3–2 in Kunshan, China in 2016 after finishing runner-up eight previous times.",
            da: "Danmark slog Indonesien 3-2 i Kunshan i 2016 efter at have tabt finalen hele otte gange tidligere.",
          },
          hostReaction: {
            en: "Ninth time was the charm — history made!",
            da: "Niende gang var lykkens gang — ren historie!",
          },
          reactionMood: "impressed",
        },
        {
          id: "bbb-q11",
          roundNumber: 2,
          orderInRound: 5,
          format: "true_false",
          points: 1,
          prompt: {
            en: "True or false: Badminton made its debut as a full Olympic medal sport at the 1992 Barcelona Games.",
            da: "Sandt eller falsk: Badminton fik debut som fuld olympisk medaljesport ved OL i Barcelona i 1992.",
          },
          correctBoolean: true,
          answerText: { en: "True", da: "Sandt" },
          explanation: {
            en: "After demonstration appearances in 1972 and 1988, badminton became an official medal sport in Barcelona 1992 (mixed doubles followed in 1996).",
            da: "Efter opvisningsrunder i 1972 og 1988 blev badminton officiel OL-sport i Barcelona 1992. Mixed double kom med i 1996.",
          },
          hostReaction: {
            en: "And we've been screaming at smashes ever since!",
            da: "Og vi har heppet på hvert eneste smash lige siden!",
          },
          reactionMood: "amused",
        },
        {
          id: "bbb-q12",
          roundNumber: 2,
          orderInRound: 6,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "Before being named after Badminton House in England, what was the game known as in 19th-century British India?",
            da: "Før spillet blev opkaldt efter Badminton House i England, hvad hed det så i 1800-tallets Britisk Indien?",
          },
          options: [
            { id: "a", label: { en: "Bombay Bounce", da: "Bombay Bounce" } },
            { id: "b", label: { en: "Poona", da: "Poona" } },
            { id: "c", label: { en: "Calcutta Cup", da: "Calcutta Cup" } },
            { id: "d", label: { en: "Featherball", da: "Featherball" } },
          ],
          correctOptionId: "b",
          answerText: { en: "Poona", da: "Poona" },
          explanation: {
            en: "British officers played 'Poona' in the garrison town of Pune before bringing the rules back to England in the 1860s and 1870s.",
            da: "Britiske officerer spillede 'Poona' i byen Pune, før de tog reglerne med hjem til England i 1860'erne og 1870'erne.",
          },
          hostReaction: {
            en: "A little bit of pub-quiz gold right there!",
            da: "Ren guldkorn til quiz-aftenen!",
          },
          reactionMood: "speaking",
        },
      ],
    },

    // =========================================================================
    // ROUND 3 — Brands, Logos & Secrets (6 questions)
    // =========================================================================
    {
      id: "bbb-r3",
      number: 3,
      title: {
        en: "Brands, Logos & Secrets",
        da: "Brands, Logoer & Hemmeligheder",
      },
      subtitle: {
        en: "Hidden animals, family feuds, and origin stories.",
        da: "Skjulte dyr, familiefejde og vilde begyndelser.",
      },
      introLine: {
        en: "Round three: Brands, Logos and Secrets. Six household names with surprising backstories.",
        da: "Runde tre: Brands, Logoer og Hemmeligheder. Seks verdenskendte navne med overraskende historier.",
      },
      partyIntroLine: {
        en: "Round three, darlings! Let's see who actually looks closely at the logos!",
        da: "Runde tre, skattebasser! Lad os se, hvem der faktisk kigger efter i logoerne!",
      },
      questions: [
        {
          id: "bbb-q13",
          roundNumber: 3,
          orderInRound: 1,
          format: "open_answer",
          points: 1,
          prompt: {
            en: "Which animal is hidden in the white space of the mountain on the Toblerone logo?",
            da: "Hvilket dyr gemmer sig i bjerget på Toblerone-logoet?",
          },
          answerText: { en: "A bear", da: "En bjørn" },
          explanation: {
            en: "The hidden bear honours Bern, Switzerland — the city where Toblerone was invented — whose coat of arms features a bear.",
            da: "Den skjulte bjørn er en hyldest til Bern i Schweiz — hvor Toblerone blev opfundet — som har en bjørn i sit byvåben.",
          },
          hostReaction: {
            en: "Now you'll never unsee it at the airport duty-free!",
            da: "Nu kan I aldrig lade være med at se den i taxfree!",
          },
          reactionMood: "amused",
        },
        {
          id: "bbb-q14",
          roundNumber: 3,
          orderInRound: 2,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "What do the four letters in IKEA stand for?",
            da: "Hvad står de fire bogstaver i IKEA for?",
          },
          options: [
            {
              id: "a",
              label: {
                en: "International Kitchens, Essentials & Accessories",
                da: "International Kitchens, Essentials & Accessories",
              },
            },
            {
              id: "b",
              label: {
                en: "Ingvar Kamprad, Elmtaryd, Agunnaryd",
                da: "Ingvar Kamprad, Elmtaryd, Agunnaryd",
              },
            },
            {
              id: "c",
              label: {
                en: "Interior Kinetics Europe Association",
                da: "Interior Kinetics Europe Association",
              },
            },
            {
              id: "d",
              label: {
                en: "Inexpensive Komfort Everyday Articles",
                da: "Inexpensive Komfort Everyday Articles",
              },
            },
          ],
          correctOptionId: "b",
          answerText: {
            en: "Ingvar Kamprad, Elmtaryd, Agunnaryd",
            da: "Ingvar Kamprad, Elmtaryd, Agunnaryd",
          },
          explanation: {
            en: "It combines founder Ingvar Kamprad's initials with Elmtaryd (his family farm) and Agunnaryd (his home parish in Småland).",
            da: "Navnet kombinerer grundlæggerens initialer med gården Elmtaryd og sognet Agunnaryd i Småland.",
          },
          hostReaction: {
            en: "Wait until you hear what the Allen wrench is called!",
            da: "Vent bare til vi kommer til unbrakonøglen!",
          },
          reactionMood: "speaking",
        },
        {
          id: "bbb-q15",
          roundNumber: 3,
          orderInRound: 3,
          format: "open_answer",
          points: 1,
          prompt: {
            en: "Which two Danish words were shortened to create the name LEGO?",
            da: "Hvilke to danske ord blev forkortet til navnet LEGO?",
          },
          answerText: { en: "Leg godt (play well)", da: "Leg godt" },
          explanation: {
            en: "LEGO comes from the Danish phrase 'leg godt,' meaning 'play well' — it only coincidentally means 'I put together' in Latin.",
            da: "LEGO kommer af 'leg godt'. At det også minder om latin for 'jeg sætter sammen', er faktisk bare et lykketræf.",
          },
          hostReaction: {
            en: "Denmark's finest export — right after pastries!",
            da: "Danmarks bedste eksportvare — lige efter wienerbrød!",
          },
          reactionMood: "impressed",
        },
        {
          id: "bbb-q16",
          roundNumber: 3,
          orderInRound: 4,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "Which classic novel inspired the name Starbucks?",
            da: "Hvilken klassisk roman inspirerede navnet Starbucks?",
          },
          options: [
            { id: "a", label: { en: "Treasure Island", da: "Skatteøen" } },
            { id: "b", label: { en: "Moby-Dick", da: "Moby-Dick" } },
            {
              id: "c",
              label: {
                en: "The Great Gatsby",
                da: "Den store Gatsby",
              },
            },
            {
              id: "d",
              label: {
                en: "Robinson Crusoe",
                da: "Robinson Crusoe",
              },
            },
          ],
          correctOptionId: "b",
          answerText: { en: "Moby-Dick", da: "Moby-Dick" },
          explanation: {
            en: "The Seattle coffee company was named after Starbuck, the first mate on the ship Pequod in Herman Melville's 1851 novel.",
            da: "Kaffekæden er opkaldt efter styrmanden Starbuck på skibet Pequod i Herman Melvilles roman fra 1851.",
          },
          hostReaction: {
            en: "And thankfully they didn't go with 'a cup of Pequod'!",
            da: "Og heldigvis gik de ikke med 'en kop Pequod'!",
          },
          reactionMood: "amused",
        },
        {
          id: "bbb-q17",
          roundNumber: 3,
          orderInRound: 5,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "Which pair of rival sportswear giants was founded by feuding German brothers Adolf and Rudolf Dassler?",
            da: "Hvilke to rivaliserende sportsbrands blev grundlagt af de stridende tyske brødre Adolf og Rudolf Dassler?",
          },
          options: [
            { id: "a", label: { en: "Nike and Reebok", da: "Nike og Reebok" } },
            { id: "b", label: { en: "Adidas and Puma", da: "Adidas og Puma" } },
            { id: "c", label: { en: "Puma and Umbro", da: "Puma og Umbro" } },
            {
              id: "d",
              label: {
                en: "Adidas and New Balance",
                da: "Adidas og New Balance",
              },
            },
          ],
          correctOptionId: "b",
          answerText: { en: "Adidas and Puma", da: "Adidas og Puma" },
          explanation: {
            en: "After splitting in 1948 in Herzogenaurach, Adi started Adidas and Rudolf started Puma — splitting their entire hometown in two.",
            da: "Efter bruddet i 1948 i Herzogenaurach stiftede Adi Adidas og Rudolf Puma — og delte hele deres hjemby i to.",
          },
          hostReaction: {
            en: "Real Housewives level family drama — with sneakers!",
            da: "Familiedrama på Real Housewives-niveau — bare med sneakers!",
          },
          reactionMood: "impressed",
        },
        {
          id: "bbb-q18",
          roundNumber: 3,
          orderInRound: 6,
          format: "true_false",
          points: 1,
          prompt: {
            en: "True or false: Before making phones and TVs, Samsung started in 1938 selling groceries, dried fish, and noodles.",
            da: "Sandt eller falsk: Før telefoner og TV startede Samsung i 1938 med at sælge dagligvarer, tørret fisk og nudler.",
          },
          correctBoolean: true,
          answerText: { en: "True", da: "Sandt" },
          explanation: {
            en: "Lee Byung-chul founded Samsung Sanghoe in Daegu, South Korea in 1938 as a trading shop; it didn't enter electronics until the late 1960s.",
            da: "Lee Byung-chul grundlagde Samsung i 1938 som en lille handelsforretning. Elektronikken kom først til i slutningen af 1960'erne.",
          },
          hostReaction: {
            en: "From dried fish to OLED TVs — glow up of the century!",
            da: "Fra tørret fisk til OLED-TV — århundredets glow up!",
          },
          reactionMood: "amused",
        },
      ],
    },

    // =========================================================================
    // ROUND 4 — The Triple-B Mashup & Numbers (7 questions)
    // =========================================================================
    {
      id: "bbb-r4",
      number: 4,
      title: {
        en: "The Triple-B Finale",
        da: "Triple-B Finalen",
      },
      subtitle: {
        en: "Fast smashes, hidden arrows, and big guesses.",
        da: "Lynhurtige smash, skjulte pile og skarpe gæt.",
      },
      introLine: {
        en: "Round four: The Triple-B Finale. Seven fast questions mixing Bravo, badminton, and brands to crown our champions!",
        da: "Runde fire: Triple-B Finalen. Syv skarpe spørgsmål med Bravo, badminton og brands, som afgør sejren!",
      },
      partyIntroLine: {
        en: "DRUMROLL PLEASE! Final round, darlings — give me everything you've got!",
        da: "TROMMEHVIRVEL, TAK! Sidste runde, skattebasser — giv den alt, hvad I har!",
      },
      questions: [
        {
          id: "bbb-q19",
          roundNumber: 4,
          orderInRound: 1,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "Which former Top Chef winner took over from Padma Lakshmi as host of Bravo's Top Chef in 2024?",
            da: "Hvilken tidligere Top Chef-vinder overtog værtrollen efter Padma Lakshmi på Bravos Top Chef i 2024?",
          },
          options: [
            { id: "a", label: { en: "Gail Simmons", da: "Gail Simmons" } },
            { id: "b", label: { en: "Kristen Kish", da: "Kristen Kish" } },
            {
              id: "c",
              label: {
                en: "Brooke Williamson",
                da: "Brooke Williamson",
              },
            },
            {
              id: "d",
              label: {
                en: "Stephanie Izard",
                da: "Stephanie Izard",
              },
            },
          ],
          correctOptionId: "b",
          answerText: { en: "Kristen Kish", da: "Kristen Kish" },
          explanation: {
            en: "Season 10 winner Kristen Kish became host starting in Season 21 (Top Chef: Wisconsin) after Padma Lakshmi's 19-season run.",
            da: "Sæson 10-vinderen Kristen Kish overtog værtrollen fra sæson 21 efter Padma Lakshmis 19 sæsoner.",
          },
          hostReaction: {
            en: "From contestant to boss — yes, chef!",
            da: "Fra deltager til chef — ja, tak!",
          },
          reactionMood: "impressed",
        },
        {
          id: "bbb-q20",
          roundNumber: 4,
          orderInRound: 2,
          format: "open_answer",
          points: 1,
          prompt: {
            en: "What hidden symbol appears in the empty space between the capital 'E' and lowercase 'x' in the FedEx logo?",
            da: "Hvilket skjult symbol gemmer sig i mellemrummet mellem stort 'E' og lille 'x' i FedEx-logoet?",
          },
          answerText: { en: "An arrow", da: "En pil" },
          explanation: {
            en: "Designed by Lindon Leader in 1994, the right-pointing arrow subtly conveys speed, precision, and forward movement.",
            da: "Designet af Lindon Leader i 1994 — pilen mod højre symboliserer fart, præcision og fremdrift.",
          },
          hostReaction: {
            en: "Over 40 design awards for one sneaky arrow!",
            da: "Over 40 designpriser for én lille skjult pil!",
          },
          reactionMood: "amused",
        },
        {
          id: "bbb-q21",
          roundNumber: 4,
          orderInRound: 3,
          format: "numerical",
          points: 1,
          prompt: {
            en: "In what year was the very first All England Open — the world's oldest badminton tournament — held?",
            da: "I hvilket år blev den allerførste All England Open — verdens ældste badmintonturnering — afholdt?",
          },
          correctNumber: 1899,
          answerText: { en: "1899", da: "1899" },
          explanation: {
            en: "First played in 1899, the All England Open remains badminton's most historic annual championship.",
            da: "All England Open blev spillet første gang i 1899 og er stadig badmintonverdenens mest traditionsrige turnering.",
          },
          hostReaction: {
            en: "Older than radio, older than airplanes, still smashing!",
            da: "Ældre end både radio og fly — og der smashes stadig!",
          },
          reactionMood: "speaking",
        },
        {
          id: "bbb-q22",
          roundNumber: 4,
          orderInRound: 4,
          format: "numerical",
          points: 1,
          prompt: {
            en: "How many US dollars was design student Carolyn Davidson originally paid in 1971 for creating the Nike Swoosh?",
            da: "Hvor mange amerikanske dollars fik designstuderende Carolyn Davidson oprindeligt i 1971 for at lave Nike-swooshen?",
          },
          correctNumber: 35,
          numberUnit: { en: "USD", da: "USD" },
          answerText: { en: "$35", da: "35 USD" },
          explanation: {
            en: "She billed $2 an hour for 17.5 hours. In 1983, Nike threw her a surprise party and gifted her 500 shares of stock and a diamond Swoosh ring.",
            da: "Hun tog 2 dollars i timen. I 1983 gav Nike hende en overraskelsesfest, 500 aktier og en diamantring formet som swooshen.",
          },
          hostReaction: {
            en: "Best $35 ever spent — and thank goodness for those shares!",
            da: "Verdens bedste 35 dollars — og heldigvis fik hun aktierne!",
          },
          reactionMood: "impressed",
        },
        {
          id: "bbb-q23",
          roundNumber: 4,
          orderInRound: 5,
          format: "numerical",
          points: 1,
          prompt: {
            en: "According to Guinness World Records, how fast in km/h is Satwiksairaj Rankireddy's record-breaking badminton smash?",
            da: "Ifølge Guinness World Records, hvor hurtigt (i km/t) er Satwiksairaj Rankireddys verdensrekord-smash i badminton?",
          },
          correctNumber: 565,
          numberUnit: { en: "km/h", da: "km/t" },
          answerText: { en: "565 km/h", da: "565 km/t" },
          explanation: {
            en: "Set in April 2023 in Japan, the 565 km/h smash broke the previous men's record (493 km/h) by 72 km/h.",
            da: "Rekorden blev sat i Japan i april 2023 og slog den tidligere rekord (493 km/t) med hele 72 km/t.",
          },
          hostReaction: {
            en: "Faster than a Formula 1 car — blink and it's gone!",
            da: "Hurtigere end en Formel 1-bil — et blink og væk er den!",
          },
          reactionMood: "impressed",
        },
        {
          id: "bbb-q24",
          roundNumber: 4,
          orderInRound: 6,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "In which year did Watch What Happens Live with Andy Cohen premiere on Bravo?",
            da: "I hvilket år havde Watch What Happens Live with Andy Cohen premiere på Bravo?",
          },
          options: [
            { id: "a", label: { en: "2006", da: "2006" } },
            { id: "b", label: { en: "2009", da: "2009" } },
            { id: "c", label: { en: "2012", da: "2012" } },
            { id: "d", label: { en: "2015", da: "2015" } },
          ],
          correctOptionId: "b",
          answerText: { en: "2009", da: "2009" },
          explanation: {
            en: "The live late-night show debuted on July 16, 2009, quickly becoming Bravo's signature after-show hangout.",
            da: "Live-talkshowet debuterede den 16. juli 2009 og blev hurtigt Bravos faste aftershow.",
          },
          hostReaction: {
            en: "Still pouring shotskis after all these years!",
            da: "Stadig gang i showet efter alle de år!",
          },
          reactionMood: "amused",
        },
        {
          id: "bbb-q25",
          roundNumber: 4,
          orderInRound: 7,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "To the nearest tenth of a metre, how long is a standard regulation badminton court?",
            da: "Hvor lang er en godkendt badmintonbane (med én decimal)?",
          },
          options: [
            { id: "a", label: { en: "11.8 metres", da: "11,8 meter" } },
            { id: "b", label: { en: "13.4 metres", da: "13,4 meter" } },
            { id: "c", label: { en: "15.2 metres", da: "15,2 meter" } },
            { id: "d", label: { en: "16.5 metres", da: "16,5 meter" } },
          ],
          correctOptionId: "b",
          answerText: { en: "13.4 metres", da: "13,4 meter" },
          explanation: {
            en: "A standard BWF badminton court measures 13.40 m long (6.1 m wide for doubles and 5.18 m wide for singles).",
            da: "En godkendt bane måler 13,40 meter i længden (6,1 meter bred i double og 5,18 meter i single).",
          },
          hostReaction: {
            en: "That's a wrap on Bravo, Badminton and Brands — tally those scores!",
            da: "Så er Bravo, Badminton og Brands i mål — tæl pointene sammen!",
          },
          reactionMood: "impressed",
        },
      ],
    },
  ],
};
