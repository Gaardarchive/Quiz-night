import type { PlayableQuiz } from "@/types/quiz";

/**
 * First complete playable quiz for Quiz Night:
 * "Friday Night Fever" / "Fredagsstamgæsten"
 *
 * 4 rounds × 8 verified questions = 32 questions total.
 * Strictly separated from UI components so future CMS/database loading can
 * replace this file without touching gameplay code.
 */
export const THE_FRIDAY_REGULAR_QUIZ: PlayableQuiz = {
  slug: "the-friday-regular",
  title: {
    en: "Friday Night Fever",
    da: "Fredagsstamgæsten",
  },
  introLine: {
    en: "Welcome to Friday Night Fever! Four rounds, thirty-two questions, pens at the ready — may the sharpest table win!",
    da: "Velkommen til Fredagsstamgæsten! Fire runder, toogtredive spørgsmål, kuglepenne klar — må det skarpeste bord vinde!",
  },
  partyIntroLine: {
    en: "YES DARLING! Welcome to Friday Night Fever! Grab your drinks, sharpen your pens, and give me a little drama — we have four fabulous rounds and thirty-two delicious questions!",
    da: "JA, SKAT! Velkommen til Fredagsstamgæsten! Grib drinksene, gør kuglepennene klar, og giv mig lidt drama — vi har fire fabelagtige runder og toogtredive skønne spørgsmål!",
  },
  rounds: [
    // =========================================================================
    // ROUND 1 — General Knowledge / Almen viden (8 questions)
    // =========================================================================
    {
      id: "fr-r1",
      number: 1,
      title: {
        en: "Warm-Up With Attitude",
        da: "Opvarmning Med Attitude",
      },
      subtitle: {
        en: "Crisp general knowledge to wake up every table.",
        da: "Skarp almen viden der vækker hele rummet.",
      },
      introLine: {
        en: "Round one: Warm-Up With Attitude. Eight quick questions covering geography, food, history, and everyday trivia.",
        da: "Runde et: Opvarmning Med Attitude. Otte skarpe spørgsmål om geografi, mad, historie og almen viden.",
      },
      partyIntroLine: {
        en: "Round one, darlings! Warm-Up With Attitude! Show me you actually read something other than group chats this week!",
        da: "Runde et, skattebasser! Opvarmning Med Attitude! Vis mig, at I faktisk har læst andet end gruppechats i denne uge!",
      },
      questions: [
        {
          id: "fr-q01",
          roundNumber: 1,
          orderInRound: 1,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "Which country is home to the world's largest population by 2024 UN estimates?",
            da: "Hvilket land har verdens største befolkning ifølge FN's opgørelse for 2024?",
          },
          options: [
            { id: "a", label: { en: "China", da: "Kina" } },
            { id: "b", label: { en: "India", da: "Indien" } },
            { id: "c", label: { en: "United States", da: "USA" } },
            { id: "d", label: { en: "Indonesia", da: "Indonesien" } },
          ],
          correctOptionId: "b",
          answerText: { en: "India", da: "Indien" },
          explanation: {
            en: "India overtook China in 2023 to become the world's most populous country, passing 1.4 billion inhabitants.",
            da: "Indien overhalede Kina i 2023 og blev verdens folkerigeste land med over 1,4 milliarder indbyggere.",
          },
          hostReaction: {
            en: "Ooh, starting spicy! China held that crown for decades — plot twist!",
            da: "Uha, vi lægger skarpt ud! Kina sad på tronen i årtier — plot twist!",
          },
          reactionMood: "amused",
        },
        {
          id: "fr-q02",
          roundNumber: 1,
          orderInRound: 2,
          format: "true_false",
          points: 1,
          prompt: {
            en: "True or False: Bananas are botanically classified as berries, while strawberries are not.",
            da: "Sandt eller falsk: Bananer er botanisk set bær, mens jordbær ikke er det.",
          },
          correctBoolean: true,
          answerText: { en: "True", da: "Sandt" },
          explanation: {
            en: "True! Botanically a berry develops from a single flower ovary — so bananas, grapes, and even avocados count, while strawberries are accessory fruits.",
            da: "Sandt! Et bær udvikles fra én frugtknude — så bananer, druer og avocadoer tæller, mens jordbær faktisk er en falsk frugt.",
          },
          hostReaction: {
            en: "I simply cannot believe what I'm seeing — the strawberry has been lying to us our whole lives!",
            da: "Jeg kan simpelthen ikke tro mine egne øjne — jordbærret har løjet for os hele livet!",
          },
          reactionMood: "skeptical",
        },
        {
          id: "fr-q03",
          roundNumber: 1,
          orderInRound: 3,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "What is the chemical symbol for gold on the periodic table?",
            da: "Hvad er det kemiske symbol for guld i det periodiske system?",
          },
          options: [
            { id: "a", label: { en: "Gd", da: "Gd" } },
            { id: "b", label: { en: "Ag", da: "Ag" } },
            { id: "c", label: { en: "Au", da: "Au" } },
            { id: "d", label: { en: "Go", da: "Go" } },
          ],
          correctOptionId: "c",
          answerText: { en: "Au", da: "Au" },
          explanation: {
            en: "Au comes from the Latin word 'aurum', meaning shining dawn. Ag is silver ('argentum').",
            da: "Au stammer fra det latinske ord 'aurum', der betyder lysende daggry. Ag er sølv ('argentum').",
          },
          hostReaction: {
            en: "My favourite element, obviously — shiny, dramatic, and worth every penny!",
            da: "Mit yndlingsgrundstof, selvfølgelig — skinnende, dramatisk og alle pengene værd!",
          },
          reactionMood: "impressed",
        },
        {
          id: "fr-q04",
          roundNumber: 1,
          orderInRound: 4,
          format: "open_answer",
          points: 1,
          prompt: {
            en: "Which city is the capital of Australia?",
            da: "Hvilken by er Australiens hovedstad?",
          },
          answerText: { en: "Canberra", da: "Canberra" },
          explanation: {
            en: "Canberra was purpose-built as a compromise between rivals Sydney and Melbourne and became the capital in 1913.",
            da: "Canberra blev bygget som et kompromis mellem rivalerne Sydney og Melbourne og blev hovedstad i 1913.",
          },
          hostReaction: {
            en: "Hands up if someone wrote Sydney! Oh honey, classic trap.",
            da: "Hænderne op hvis nogen skrev Sydney! Åh søde, klassisk fælde.",
          },
          reactionMood: "amused",
        },
        {
          id: "fr-q05",
          roundNumber: 1,
          orderInRound: 5,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "Which painter created the iconic ceiling frescoes of the Sistine Chapel in Vatican City?",
            da: "Hvilken kunstner malede det berømte loft i Det Sixtinske Kapel i Vatikanet?",
          },
          options: [
            { id: "a", label: { en: "Leonardo da Vinci", da: "Leonardo da Vinci" } },
            { id: "b", label: { en: "Michelangelo", da: "Michelangelo" } },
            { id: "c", label: { en: "Raphael", da: "Rafael" } },
            { id: "d", label: { en: "Botticelli", da: "Botticelli" } },
          ],
          correctOptionId: "b",
          answerText: { en: "Michelangelo", da: "Michelangelo" },
          explanation: {
            en: "Michelangelo painted the ceiling between 1508 and 1512 while standing on wooden scaffolding, despite famously insisting he was a sculptor, not a painter.",
            da: "Michelangelo malede loftet fra 1508 til 1512 stående på et træstillads — selvom han insisterede på, at han var billedhugger, ikke maler.",
          },
          hostReaction: {
            en: "Complaining about a project and still delivering a masterpiece? Iconic behaviour.",
            da: "At brokke sig over en opgave og stadig levere et mesterværk? Rent ikonisk.",
          },
          reactionMood: "impressed",
        },
        {
          id: "fr-q06",
          roundNumber: 1,
          orderInRound: 6,
          format: "true_false",
          points: 1,
          prompt: {
            en: "True or False: An octopus has three hearts.",
            da: "Sandt eller falsk: En blæksprutte har tre hjerter.",
          },
          correctBoolean: true,
          answerText: { en: "True", da: "Sandt" },
          explanation: {
            en: "Two branchial hearts pump blood through the gills, while a third systemic heart pumps blood to the rest of the body.",
            da: "To hjerter pumper blod gennem gællerne, mens et tredje hjerte pumper blod rundt i resten af kroppen.",
          },
          hostReaction: {
            en: "Three hearts and still better at multitasking than half of this room!",
            da: "Tre hjerter og stadig bedre til multitasking end halvdelen af rummet!",
          },
          reactionMood: "amused",
        },
        {
          id: "fr-q07",
          roundNumber: 1,
          orderInRound: 7,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "Which Japanese dish takes its name from the phrase 'vinegared rice', not 'raw fish'?",
            da: "Hvilken japansk ret har navn efter 'eddike-ris' — og ikke 'rå fisk'?",
          },
          options: [
            { id: "a", label: { en: "Sashimi", da: "Sashimi" } },
            { id: "b", label: { en: "Tempura", da: "Tempura" } },
            { id: "c", label: { en: "Sushi", da: "Sushi" } },
            { id: "d", label: { en: "Ramen", da: "Ramen" } },
          ],
          correctOptionId: "c",
          answerText: { en: "Sushi", da: "Sushi" },
          explanation: {
            en: "Sushi refers specifically to the seasoned vinegared rice. Sashimi is the term for thinly sliced raw fish or meat served on its own.",
            da: "Sushi betyder selve den krydrede eddike-ris. Sashimi er derimod de tyndt skårne skiver rå fisk serveret alene.",
          },
          hostReaction: {
            en: "Consider yourselves officially educated before the next takeaway order!",
            da: "Så blev I officielt klogere inden næste takeaway-bestilling!",
          },
          reactionMood: "welcoming",
        },
        {
          id: "fr-q08",
          roundNumber: 1,
          orderInRound: 8,
          format: "open_answer",
          points: 1,
          prompt: {
            en: "What is the longest river flowing through mainland South America?",
            da: "Hvad hedder den længste flod i Sydamerika?",
          },
          answerText: { en: "Amazon River", da: "Amazonfloden" },
          explanation: {
            en: "Stretching roughly 6,400 km, the Amazon carries more water than the next seven largest rivers in the world combined.",
            da: "Med cirka 6.400 km fører Amazonfloden mere vand end de næste syv største floder i verden tilsammen.",
          },
          hostReaction: {
            en: "Round one complete! Check your scores and hydrate, darlings.",
            da: "Runde et er i mål! Tjek pointene og tag en tår, skattebasser.",
          },
          reactionMood: "impressed",
        },
      ],
    },

    // =========================================================================
    // ROUND 2 — Nordic & Culture / Norden & Kultur (8 questions)
    // =========================================================================
    {
      id: "fr-r2",
      number: 2,
      title: {
        en: "Nordic Charm & Quirks",
        da: "Nordisk Charme & Særheder",
      },
      subtitle: {
        en: "History, geography, design, and local pride.",
        da: "Historie, geografi, design og lidt lokal stolthed.",
      },
      introLine: {
        en: "Round two takes us north: Nordic Charm and Quirks. Time to see who knows their neighbors.",
        da: "Runde to tager os nordpå: Nordisk Charme og Særheder. Tid til at se, hvem der kender naboerne.",
      },
      partyIntroLine: {
        en: "Oh honey, round two is pure Nordic glamour! Bridges, Vikings, legends, and pastries — bring your A-game!",
        da: "Åh søde, runde to er ren nordisk glamour! Broer, vikinger, legender og kage — på med vinderhatten!",
      },
      questions: [
        {
          id: "fr-q09",
          roundNumber: 2,
          orderInRound: 1,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "Which year did the Øresund Bridge officially open between Denmark and Sweden?",
            da: "Hvilket år åbnede Øresundsbroen officielt mellem Danmark og Sverige?",
          },
          options: [
            { id: "a", label: { en: "1998", da: "1998" } },
            { id: "b", label: { en: "2000", da: "2000" } },
            { id: "c", label: { en: "2002", da: "2002" } },
            { id: "d", label: { en: "2004", da: "2004" } },
          ],
          correctOptionId: "b",
          answerText: { en: "2000 (July 1)", da: "2000 (1. juli)" },
          explanation: {
            en: "The Øresund Bridge opened on 1 July 2000, inaugurated by Denmark's Queen Margrethe II and Sweden's King Carl XVI Gustaf.",
            da: "Øresundsbroen åbnede 1. juli 2000 og blev indviet af Dronning Margrethe II og Kong Carl XVI Gustaf.",
          },
          hostReaction: {
            en: "July 2000! And ever since, crossing to Sweden has been gloriously dramatic — ask any crime show.",
            da: "Juli 2000! Og lige siden har turen over Øresund været ren krimidrama.",
          },
          reactionMood: "welcoming",
        },
        {
          id: "fr-q10",
          roundNumber: 2,
          orderInRound: 2,
          format: "open_answer",
          points: 1,
          prompt: {
            en: "Which Danish fairy-tale author wrote 'The Ugly Duckling' and 'The Little Mermaid'?",
            da: "Hvilken dansk forfatter skrev 'Den grimme ælling' og 'Den lille Havfrue'?",
          },
          answerText: { en: "Hans Christian Andersen", da: "H.C. Andersen" },
          explanation: {
            en: "Born in Odense in 1805, H.C. Andersen's fairy tales have been translated into more than 125 languages.",
            da: "H.C. Andersen blev født i Odense i 1805, og hans eventyr er oversat til mere end 125 sprog.",
          },
          hostReaction: {
            en: "If nobody got that one, I am calling security!",
            da: "Hvis nogen missede den der, ringer jeg efter sikkerhedsvagterne!",
          },
          reactionMood: "skeptical",
        },
        {
          id: "fr-q11",
          roundNumber: 2,
          orderInRound: 3,
          format: "true_false",
          points: 1,
          prompt: {
            en: "True or False: Finland is officially nicknamed 'The Land of a Thousand Lakes', though it actually has over 100,000 lakes.",
            da: "Sandt eller falsk: Finland kaldes 'De tusind søers land', selvom landet faktisk har over 100.000 søer.",
          },
          correctBoolean: true,
          answerText: { en: "True", da: "Sandt" },
          explanation: {
            en: "True! Finland has roughly 188,000 lakes larger than 500 square metres.",
            da: "Sandt! Finland har omkring 188.000 søer større end 500 kvadratmeter.",
          },
          hostReaction: {
            en: "A tiny bit modest, Finland — I respect the understated drama!",
            da: "Lidt beskedent af Finland — jeg elsker den diskrete drama-stil!",
          },
          reactionMood: "amused",
        },
        {
          id: "fr-q12",
          roundNumber: 2,
          orderInRound: 4,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "In which Danish town was the LEGO Group founded in 1932?",
            da: "I hvilken dansk by blev LEGO grundlagt i 1932?",
          },
          options: [
            { id: "a", label: { en: "Aarhus", da: "Aarhus" } },
            { id: "b", label: { en: "Billund", da: "Billund" } },
            { id: "c", label: { en: "Esbjerg", da: "Esbjerg" } },
            { id: "d", label: { en: "Kolding", da: "Kolding" } },
          ],
          correctOptionId: "b",
          answerText: { en: "Billund", da: "Billund" },
          explanation: {
            en: "Carpenter Ole Kirk Christiansen started making wooden toys in Billund; the name comes from the Danish words 'leg godt' (play well).",
            da: "Tømreren Ole Kirk Christiansen begyndte at lave trælegetøj i Billund; navnet kommer af 'leg godt'.",
          },
          hostReaction: {
            en: "Step on one barefoot and you'll discover a whole new vocabulary!",
            da: "Træd på én med bare tæer, og du opfinder et helt nyt sprog!",
          },
          reactionMood: "amused",
        },
        {
          id: "fr-q13",
          roundNumber: 2,
          orderInRound: 5,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "Which country has won the Eurovision Song Contest the most times overall, tied at 7 victories (as of 2024)?",
            da: "Hvilke to lande deler rekorden for flest Eurovision-sejre med hver 7 sejre (pr. 2024)?",
          },
          options: [
            { id: "a", label: { en: "Sweden & Ireland", da: "Sverige & Irland" } },
            { id: "b", label: { en: "Sweden & Denmark", da: "Sverige & Danmark" } },
            { id: "c", label: { en: "Norway & Italy", da: "Norge & Italien" } },
            { id: "d", label: { en: "France & Ireland", da: "Frankrig & Irland" } },
          ],
          correctOptionId: "a",
          answerText: { en: "Sweden & Ireland", da: "Sverige & Irland" },
          explanation: {
            en: "Loreen's 2023 victory with 'Tattoo' gave Sweden its 7th win, tying Ireland's long-standing record of seven crowns.",
            da: "Loreens sejr i 2023 med 'Tattoo' sikrede Sverige landets 7. sejr, så de delte rekorden med Irland.",
          },
          hostReaction: {
            en: "DRUMROLL PLEASE for the most fabulous rivalry in Europe! Seven crowns each!",
            da: "TROMMEHVIRVEL, TAK, for Europas mest glamourøse rivalisering! Syv kroner hver!",
          },
          reactionMood: "impressed",
        },
        {
          id: "fr-q14",
          roundNumber: 2,
          orderInRound: 6,
          format: "open_answer",
          points: 1,
          prompt: {
            en: "What is the name of Norway's highest mountain peak?",
            da: "Hvad hedder Norges højeste bjerg?",
          },
          answerText: { en: "Galdhøpiggen", da: "Galdhøpiggen" },
          explanation: {
            en: "Located in the Jotunheimen range, Galdhøpiggen rises to 2,469 metres above sea level.",
            da: "Galdhøpiggen ligger i Jotunheimen og rejser sig 2.469 meter over havets overflade.",
          },
          hostReaction: {
            en: "Points if you got close to spelling it — I'm generous like that!",
            da: "Der gives point for at komme tæt på stavningen — så sød er jeg!",
          },
          reactionMood: "welcoming",
        },
        {
          id: "fr-q15",
          roundNumber: 2,
          orderInRound: 7,
          format: "true_false",
          points: 1,
          prompt: {
            en: "True or False: Greenland is the world's largest island that is not a continent.",
            da: "Sandt eller falsk: Grønland er verdens største ø, der ikke er et kontinent.",
          },
          correctBoolean: true,
          answerText: { en: "True", da: "Sandt" },
          explanation: {
            en: "True! Covering over 2.1 million square kilometres, Greenland is nearly three times the size of New Guinea, the second-largest island.",
            da: "Sandt! Med over 2,1 millioner kvadratkilometer er Grønland næsten tre gange så stor som Ny Guinea.",
          },
          hostReaction: {
            en: "Big, icy, breathtaking — basically a diva in geography form.",
            da: "Stor, iskold og betagende — nærmest en diva i kortform.",
          },
          reactionMood: "impressed",
        },
        {
          id: "fr-q16",
          roundNumber: 2,
          orderInRound: 8,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "Which famous Copenhagen amusement park opened in 1843, making it one of the world's oldest still operating?",
            da: "Hvilken berømt forlystelsespark i København åbnede i 1843?",
          },
          options: [
            { id: "a", label: { en: "Bakken", da: "Bakken" } },
            { id: "b", label: { en: "Tivoli Gardens", da: "Tivoli" } },
            { id: "c", label: { en: "Liseberg", da: "Liseberg" } },
            { id: "d", label: { en: "Djurs Sommerland", da: "Djurs Sommerland" } },
          ],
          correctOptionId: "b",
          answerText: { en: "Tivoli Gardens", da: "Tivoli" },
          explanation: {
            en: "Tivoli opened on 15 August 1843 and famously inspired Walt Disney. Note: Bakken (1583) is even older — that's why the question says 1843!",
            da: "Tivoli åbnede 15. august 1843 og inspirerede Walt Disney. Bakken (fra 1583) er ældre — derfor årstallet 1843!",
          },
          hostReaction: {
            en: "Did Bakken tempt anyone? Oh honey, always read the year!",
            da: "Blev nogen fristet af Bakken? Åh søde, læs altid årstallet!",
          },
          reactionMood: "amused",
        },
      ],
    },

    // =========================================================================
    // ROUND 3 — Music, Film & Pop / Musik, Film & Pop (8 questions)
    // =========================================================================
    {
      id: "fr-r3",
      number: 3,
      title: {
        en: "Pop, Cinema & Iconics",
        da: "Pop, Film & Ikoner",
      },
      subtitle: {
        en: "Big anthems, box-office moments, and guilty pleasures.",
        da: "Store hits, biografklassikere og rene guilty pleasures.",
      },
      introLine: {
        en: "Round three: Pop, Cinema and Iconics. Eight questions about music, movies, and pop-culture gold.",
        da: "Runde tre: Pop, Film og Ikoner. Otte spørgsmål om musik, film og ren popkultur.",
      },
      partyIntroLine: {
        en: "YES DARLING, my favourite act! Lights down, drama up — it's Pop, Cinema and Iconics!",
        da: "JA, SKAT, min yndlingsakt! Dæmp lyset og skru op for dramaet — tid til Pop, Film og Ikoner!",
      },
      questions: [
        {
          id: "fr-q17",
          roundNumber: 3,
          orderInRound: 1,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "Which ABBA hit begins with the lyric 'You can dance, you can jive, having the time of your life'?",
            da: "Hvilket ABBA-hit har teksten 'You can dance, you can jive, having the time of your life'?",
          },
          options: [
            { id: "a", label: { en: "Mamma Mia", da: "Mamma Mia" } },
            { id: "b", label: { en: "Waterloo", da: "Waterloo" } },
            { id: "c", label: { en: "Dancing Queen", da: "Dancing Queen" } },
            { id: "d", label: { en: "Gimme! Gimme! Gimme!", da: "Gimme! Gimme! Gimme!" } },
          ],
          correctOptionId: "c",
          answerText: { en: "Dancing Queen", da: "Dancing Queen" },
          explanation: {
            en: "Released in 1976, 'Dancing Queen' became ABBA's only US Billboard Hot 100 number-one single.",
            da: "'Dancing Queen' udkom i 1976 og blev ABBA's eneste nummer 1-hit på den amerikanske Billboard Hot 100.",
          },
          hostReaction: {
            en: "No singing at the tables — wait, actually, ALWAYS sing ABBA!",
            da: "Ingen sang ved bordene — vent, nej, syng ALTID med på ABBA!",
          },
          reactionMood: "impressed",
        },
        {
          id: "fr-q18",
          roundNumber: 3,
          orderInRound: 2,
          format: "open_answer",
          points: 1,
          prompt: {
            en: "Which 1994 film stars Tom Hanks as a man waiting on a bench telling strangers 'Life was like a box of chocolates'?",
            da: "I hvilken film fra 1994 spiller Tom Hanks hovedrollen med replikken 'Livet er som en æske chokolade'?",
          },
          answerText: { en: "Forrest Gump", da: "Forrest Gump" },
          explanation: {
            en: "Forrest Gump won six Academy Awards, including Best Picture, Best Director (Robert Zemeckis), and Best Actor (Tom Hanks).",
            da: "Forrest Gump vandt seks Oscars, inklusiv Bedste Film, Bedste Instruktør og Bedste Mandlige Hovedrolle.",
          },
          hostReaction: {
            en: "A classic — and frankly, I never say no to a box of chocolates either.",
            da: "En sand klassiker — og jeg siger altså heller aldrig nej til en æske chokolade.",
          },
          reactionMood: "amused",
        },
        {
          id: "fr-q19",
          roundNumber: 3,
          orderInRound: 3,
          format: "true_false",
          points: 1,
          prompt: {
            en: "True or False: Michael Jackson's 'Thriller' (1982) remains the best-selling album of all time.",
            da: "Sandt eller falsk: Michael Jacksons 'Thriller' (1982) er stadig verdens bedst sælgende album nogensinde.",
          },
          correctBoolean: true,
          answerText: { en: "True", da: "Sandt" },
          explanation: {
            en: "True! Estimates place worldwide sales at roughly 70 million copies, far ahead of every other studio album.",
            da: "Sandt! Det anslås at have solgt omkring 70 millioner eksemplarer på verdensplan.",
          },
          hostReaction: {
            en: "Seventy million copies! Now THAT is what I call an album launch.",
            da: "Halvfjerds millioner! DÉT kalder jeg en albumudgivelse.",
          },
          reactionMood: "impressed",
        },
        {
          id: "fr-q20",
          roundNumber: 3,
          orderInRound: 4,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "Which Danish film won the 2021 Oscar for Best International Feature Film?",
            da: "Hvilken dansk film vandt Oscar for Bedste Internationale Film i 2021?",
          },
          options: [
            { id: "a", label: { en: "The Hunt (Jagten)", da: "Jagten" } },
            { id: "b", label: { en: "Another Round (Druk)", da: "Druk" } },
            { id: "c", label: { en: "Riders of Justice", da: "Retfærdighedens ryttere" } },
            { id: "d", label: { en: "Queen of Hearts", da: "Dronningen" } },
          ],
          correctOptionId: "b",
          answerText: { en: "Another Round (Druk)", da: "Druk" },
          explanation: {
            en: "Directed by Thomas Vinterberg and starring Mads Mikkelsen, 'Another Round' swept awards worldwide — and featured that unforgettable final dance.",
            da: "Instrueret af Thomas Vinterberg med Mads Mikkelsen i hovedrollen — og selvfølgelig den uforglemmelige slutdans.",
          },
          hostReaction: {
            en: "If Mads can dance on the harbour, you can celebrate that point!",
            da: "Hvis Mads kan danse på kajen, kan I også fejre det point!",
          },
          reactionMood: "impressed",
        },
        {
          id: "fr-q21",
          roundNumber: 3,
          orderInRound: 5,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "What is the name of the fictional coffee shop where the six main characters hang out in 'Friends'?",
            da: "Hvad hedder den berømte kaffebar, hvor vennerne hænger ud i serien 'Friends'?",
          },
          options: [
            { id: "a", label: { en: "Java Joe's", da: "Java Joe's" } },
            { id: "b", label: { en: "Central Perk", da: "Central Perk" } },
            { id: "c", label: { en: "Bean Scene", da: "Bean Scene" } },
            { id: "d", label: { en: "Monk's Café", da: "Monk's Café" } },
          ],
          correctOptionId: "b",
          answerText: { en: "Central Perk", da: "Central Perk" },
          explanation: {
            en: "Central Perk featured the iconic orange couch in Greenwich Village. (Monk's Café was the diner in Seinfeld.)",
            da: "Central Perk havde den ikoniske orange sofa i Greenwich Village. (Monk's Café var fra Seinfeld.)",
          },
          hostReaction: {
            en: "Could that question BE any easier? Hopefully everyone nailed it!",
            da: "Kunne det spørgsmål VÆRE nemmere? Håber alle fik den!",
          },
          reactionMood: "amused",
        },
        {
          id: "fr-q22",
          roundNumber: 3,
          orderInRound: 6,
          format: "open_answer",
          points: 1,
          prompt: {
            en: "Which British band released the landmark 1975 rock-opera single 'Bohemian Rhapsody'?",
            da: "Hvilket britisk band udgav rockklassikeren 'Bohemian Rhapsody' i 1975?",
          },
          answerText: { en: "Queen", da: "Queen" },
          explanation: {
            en: "Written by Freddie Mercury, 'Bohemian Rhapsody' famously broke radio rules with a nearly six-minute runtime and zero traditional chorus.",
            da: "Skrevet af Freddie Mercury — sangen brød alle radioregler med næsten seks minutters spilletid og intet traditionelt omkvæd.",
          },
          hostReaction: {
            en: "Freddie forever, darlings! Pure theatrical perfection.",
            da: "Freddie for evigt, skat! Ren teatralsk perfektion.",
          },
          reactionMood: "impressed",
        },
        {
          id: "fr-q23",
          roundNumber: 3,
          orderInRound: 7,
          format: "true_false",
          points: 1,
          prompt: {
            en: "True or False: The famous 'I'll be back' line was spoken by Arnold Schwarzenegger in 'The Terminator' (1984).",
            da: "Sandt eller falsk: Den berømte replik 'I'll be back' blev sagt af Arnold Schwarzenegger i 'The Terminator' (1984).",
          },
          correctBoolean: true,
          answerText: { en: "True", da: "Sandt" },
          explanation: {
            en: "True! Arnold originally asked to say 'I will be back', feeling the contraction sounded unnatural, before James Cameron insisted on the now-iconic delivery.",
            da: "Sandt! Arnold ville først sige 'I will be back', men instruktør James Cameron holdt fast i den ikoniske udgave.",
          },
          hostReaction: {
            en: "And just like that — we'll be right back with the final question of the round!",
            da: "Og lige sådan — videre til rundens allersidste spørgsmål!",
          },
          reactionMood: "welcoming",
        },
        {
          id: "fr-q24",
          roundNumber: 3,
          orderInRound: 8,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "Which artist swept Album of the Year at the 2024 Grammys, becoming the first person ever to win it four times?",
            da: "Hvilken kunstner vandt Album of the Year ved Grammy-uddelingen 2024 og satte rekord med fire sejre?",
          },
          options: [
            { id: "a", label: { en: "Beyoncé", da: "Beyoncé" } },
            { id: "b", label: { en: "Taylor Swift", da: "Taylor Swift" } },
            { id: "c", label: { en: "Adele", da: "Adele" } },
            { id: "d", label: { en: "Stevie Wonder", da: "Stevie Wonder" } },
          ],
          correctOptionId: "b",
          answerText: { en: "Taylor Swift", da: "Taylor Swift" },
          explanation: {
            en: "Winning for 'Midnights' made Taylor Swift the first artist with four Album of the Year Grammys, passing Frank Sinatra, Stevie Wonder, and Paul Simon.",
            da: "Med 'Midnights' blev Taylor Swift den første til at vinde prisen fire gange — forbi Frank Sinatra, Stevie Wonder og Paul Simon.",
          },
          hostReaction: {
            en: "Four Grammys! I can barely get four tables to stop whispering during clues!",
            da: "Fire Grammys! Jeg kan knap få fire borde til at holde op med at hviske!",
          },
          reactionMood: "skeptical",
        },
      ],
    },

    // =========================================================================
    // ROUND 4 — Numbers & Grand Finale / Tal & Store Finale (8 questions)
    // =========================================================================
    {
      id: "fr-r4",
      number: 4,
      title: {
        en: "Big Numbers, Big Finish",
        da: "Store Tal, Stor Finale",
      },
      subtitle: {
        en: "Closest guesses and high-energy tiebreakers decide the crown.",
        da: "Tætte gæt og store finaler afgør, hvem der løber med sejren.",
      },
      introLine: {
        en: "Round four: the Grand Finale! Numerical estimates and bold finishers. Closest table takes the glory.",
        da: "Runde fire: Den Store Finale! Talspørgsmål og skarpe afslutninger. Tættest på tager sejren.",
      },
      partyIntroLine: {
        en: "DRUMROLL PLEASE! It's the Grand Finale, darling! Numbers, nerves, and glory on the line — let's make it unforgettable!",
        da: "TROMMEHVIRVEL, TAK! Det er Den Store Finale, skat! Tal, nerver og ære på spil — nu afgøres det!",
      },
      questions: [
        {
          id: "fr-q25",
          roundNumber: 4,
          orderInRound: 1,
          format: "numerical",
          points: 1,
          prompt: {
            en: "How tall is the Eiffel Tower in Paris (to the tip of the antenna, as of 2022)?",
            da: "Hvor højt er Eiffeltårnet i Paris (helt til toppen af antennen, siden 2022)?",
          },
          correctNumber: 330,
          numberUnit: { en: "metres", da: "meter" },
          answerText: { en: "330 metres", da: "330 meter" },
          explanation: {
            en: "A new radio antenna added by helicopter in March 2022 raised the Eiffel Tower's height from 324 m to 330 m.",
            da: "En ny radioantenne løftet på plads med helikopter i marts 2022 øgede højden fra 324 til 330 meter.",
          },
          hostReaction: {
            en: "Tall, dramatic, and glowing at night — remind you of anyone?",
            da: "Høj, dramatisk og funklende om natten — minder det jer om nogen?",
          },
          reactionMood: "amused",
        },
        {
          id: "fr-q26",
          roundNumber: 4,
          orderInRound: 2,
          format: "numerical",
          points: 1,
          prompt: {
            en: "How many keys are on a standard full-size modern piano?",
            da: "Hvor mange tangenter er der på et standard fuldstørrelses klaver?",
          },
          correctNumber: 88,
          numberUnit: { en: "keys", da: "tangenter" },
          answerText: { en: "88 keys", da: "88 tangenter" },
          explanation: {
            en: "A standard piano has 52 white keys and 36 black keys, totaling 88 keys spanning just over seven octaves.",
            da: "Et standardklaver har 52 hvide og 36 sorte tangenter — i alt 88 tangenter over lidt mere end syv oktaver.",
          },
          hostReaction: {
            en: "Eighty-eight! Point to whoever actually nailed it exactly!",
            da: "Otteogfirs! Et stort point til dem, der ramte lige på!",
          },
          reactionMood: "impressed",
        },
        {
          id: "fr-q27",
          roundNumber: 4,
          orderInRound: 3,
          format: "numerical",
          points: 1,
          prompt: {
            en: "How many bones are in the average adult human body?",
            da: "Hvor mange knogler har et voksent menneske i gennemsnit?",
          },
          correctNumber: 206,
          numberUnit: { en: "bones", da: "knogler" },
          answerText: { en: "206 bones", da: "206 knogler" },
          explanation: {
            en: "Babies are born with around 270 soft bones, many of which fuse together during childhood to leave 206 in adulthood.",
            da: "Babyer fødes med omkring 270 knogler, men mange vokser sammen i barndommen til 206 som voksen.",
          },
          hostReaction: {
            en: "Give the point to the closest team — or exact if someone's secretly a doctor!",
            da: "Giv pointet til det tætteste hold — medmindre der sidder en læge ved bordet!",
          },
          reactionMood: "welcoming",
        },
        {
          id: "fr-q28",
          roundNumber: 4,
          orderInRound: 4,
          format: "numerical",
          points: 1,
          prompt: {
            en: "In what year did the Titanic sink in the North Atlantic?",
            da: "Hvilket år sank Titanic i Nordatlanten?",
          },
          correctNumber: 1912,
          answerText: { en: "1912", da: "1912" },
          explanation: {
            en: "RMS Titanic struck an iceberg on the night of 14 April 1912 and sank in the early hours of 15 April.",
            da: "Titanic ramte isbjerget natten til 14. april 1912 og sank tidligt om morgenen 15. april.",
          },
          hostReaction: {
            en: "1912 — and yes, I still believe there was room on that door!",
            da: "1912 — og ja, jeg mener stadig, at der var plads på den dør!",
          },
          reactionMood: "skeptical",
        },
        {
          id: "fr-q29",
          roundNumber: 4,
          orderInRound: 5,
          format: "numerical",
          points: 1,
          prompt: {
            en: "How many minutes are in a full 24-hour day?",
            da: "Hvor mange minutter er der i et helt døgn på 24 timer?",
          },
          correctNumber: 1440,
          numberUnit: { en: "minutes", da: "minutter" },
          answerText: { en: "1,440 minutes", da: "1.440 minutter" },
          explanation: {
            en: "24 hours × 60 minutes = 1,440 minutes — hopefully spent doing better things than arguing over quiz answers!",
            da: "24 timer × 60 minutter = 1.440 minutter — forhåbentlig brugt klogt!",
          },
          hostReaction: {
            en: "Mental math after a drink? Brave, honey, very brave!",
            da: "Hovedregning midt i festen? Modigt, skat, meget modigt!",
          },
          reactionMood: "amused",
        },
        {
          id: "fr-q30",
          roundNumber: 4,
          orderInRound: 6,
          format: "open_answer",
          points: 1,
          prompt: {
            en: "Which planet in our solar system is known as the Red Planet?",
            da: "Hvilken planet i vores solsystem kaldes Den Røde Planet?",
          },
          answerText: { en: "Mars", da: "Mars" },
          explanation: {
            en: "Mars gets its rusty red appearance from iron oxide (rust) covering much of its surface.",
            da: "Mars får sin rustrøde farve fra jernoxid (rust) på størstedelen af overfladen.",
          },
          hostReaction: {
            en: "A breather before the last two big swings — don't slip now!",
            da: "En lille vejrtrækning inden de sidste to store spørgsmål — hold fokus!",
          },
          reactionMood: "welcoming",
        },
        {
          id: "fr-q31",
          roundNumber: 4,
          orderInRound: 7,
          format: "numerical",
          points: 1,
          prompt: {
            en: "Roughly how long is a standard Olympic marathon race in kilometres (rounded to nearest whole km)?",
            da: "Hvor langt er et officielt maratonløb i kilometer (afrundet til nærmeste hele km)?",
          },
          correctNumber: 42,
          numberUnit: { en: "km", da: "km" },
          answerText: { en: "42 km (42.195 km)", da: "42 km (42,195 km)" },
          explanation: {
            en: "The official distance is 42.195 km, famously standardized at the 1908 London Olympics so the race finished in front of the Royal Box.",
            da: "Den officielle distance er 42,195 km — fastsat ved OL i London 1908, så løbet sluttede foran den kongelige loge.",
          },
          hostReaction: {
            en: "Forty-two kilometres! I get winded walking to the bar!",
            da: "Toogfyrre kilometer! Jeg bliver forpustet af at gå hen til baren!",
          },
          reactionMood: "amused",
        },
        {
          id: "fr-q32",
          roundNumber: 4,
          orderInRound: 8,
          format: "numerical",
          points: 1,
          prompt: {
            en: "Final question! How many degrees are in the interior angles of a triangle combined?",
            da: "Sidste spørgsmål! Hvor mange grader giver vinkelsummen i en trekant tilsammen?",
          },
          correctNumber: 180,
          numberUnit: { en: "degrees", da: "grader" },
          answerText: { en: "180 degrees", da: "180 grader" },
          explanation: {
            en: "In flat (Euclidean) geometry, the three interior angles of every triangle always add up to exactly 180°.",
            da: "I almindelig plan geometri giver de tre vinkler i enhver trekant altid præcis 180 grader.",
          },
          hostReaction: {
            en: "Pens down, darlings! Tally those final points — it is time to crown our champions!",
            da: "Kuglepennene ned, skattebasser! Tæl de sidste point sammen — nu skal vi kåre aftenens mestre!",
          },
          reactionMood: "impressed",
        },
      ],
    },
  ],
};
