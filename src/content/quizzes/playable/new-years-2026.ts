import type { PlayableQuiz } from "@/types/quiz";

/**
 * 2026 New Year's Quiz ("2026 — Årets Store Show" / "2026 — The Big Year-End Quiz")
 * 4 rounds × (6 + 6 + 6 + 7) = 25 verified questions covering real 2026 events.
 *
 * Cost-efficiency design:
 * - Lean spoken reveals: prompt + short crisp answer spoken, full fact shown on screen.
 * - Optional Party Henrik intro lines reuse existing host vibes cleanly.
 */
export const NEW_YEARS_2026_QUIZ: PlayableQuiz = {
  slug: "new-years-2026",
  title: {
    en: "2026 New Year's Quiz",
    da: "Nytårsquiz 2026",
  },
  introLine: {
    en: "Welcome to the 2026 New Year's Quiz! Four rounds, twenty-five questions from the biggest year we just lived through. Raise your glasses and grab your pens!",
    da: "Velkommen til Nytårsquiz 2026! Fire runder, femogtyve spørgsmål om året der gik. Hæv glassene og find kuglepennene frem!",
  },
  partyIntroLine: {
    en: "YES DARLING, happy New Year! Four sparkling rounds, twenty-five juicy questions from 2026. Pour the bubbles and show me what you remember!",
    da: "JA, SKAT, godt nytår! Fire sprudlende runder, femogtyve spørgsmål fra 2026. Op med boblerne og vis mig, hvad I kan huske!",
  },
  rounds: [
    // =========================================================================
    // ROUND 1 — Sports & Nordic Glory (6 questions)
    // =========================================================================
    {
      id: "ny26-r1",
      number: 1,
      title: {
        en: "Sport & Gold Medals",
        da: "Sport & Guldmedaljer",
      },
      subtitle: {
        en: "Winter Games, World Cup drama, and Danish glory.",
        da: "Vinter-OL, VM-drama og dansk triumf.",
      },
      introLine: {
        en: "Round one: Sport and Gold Medals. Six highlights from an unforgettable 2026 sporting year.",
        da: "Runde et: Sport og Guldmedaljer. Seks højdepunkter fra et uforglemmeligt sportsår 2026.",
      },
      partyIntroLine: {
        en: "Round one, darlings! Sport and Gold Medals — cheer loudly and write neatly!",
        da: "Runde et, skattebasser! Sport og Guldmedaljer — hep højt og skriv pænt!",
      },
      questions: [
        {
          id: "ny26-q01",
          roundNumber: 1,
          orderInRound: 1,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "Which country won the 2026 FIFA World Cup final in New York/New Jersey?",
            da: "Hvilket land vandt VM i fodbold 2026 i New York/New Jersey?",
          },
          options: [
            { id: "a", label: { en: "Argentina", da: "Argentina" } },
            { id: "b", label: { en: "France", da: "Frankrig" } },
            { id: "c", label: { en: "Spain", da: "Spanien" } },
            { id: "d", label: { en: "England", da: "England" } },
          ],
          correctOptionId: "c",
          answerText: { en: "Spain", da: "Spanien" },
          explanation: {
            en: "Spain defeated Argentina 1–0 after extra time at MetLife Stadium to claim their second World Cup title.",
            da: "Spanien slog Argentina 1-0 efter forlænget spilletid på MetLife Stadium og vandt deres anden VM-titel.",
          },
          hostReaction: {
            en: "Extra-time drama at MetLife! Pure championship cinema.",
            da: "Drama i forlænget spilletid! Ren VM-magi.",
          },
          reactionMood: "impressed",
        },
        {
          id: "ny26-q02",
          roundNumber: 1,
          orderInRound: 2,
          format: "open_answer",
          points: 1,
          prompt: {
            en: "Who won Denmark's historic silver medal in speed skating at the 2026 Winter Olympics in Milano Cortina?",
            da: "Hvem vandt Danmarks historiske sølvmedalje i hurtigløb på skøjter ved Vinter-OL 2026 i Milano Cortina?",
          },
          answerText: { en: "Viktor Hald Thorup", da: "Viktor Hald Thorup" },
          explanation: {
            en: "Viktor Hald Thorup took silver in the men's mass start — Denmark's first-ever individual Winter Olympic medal.",
            da: "Viktor Hald Thorup vandt sølv i mændenes massestart — Danmarks første individuelle vinter-OL-medalje nogensinde.",
          },
          hostReaction: {
            en: "Give a huge cheer for Danish Olympic history!",
            da: "Kæmpe bifald for dansk OL-historie!",
          },
          reactionMood: "impressed",
        },
        {
          id: "ny26-q03",
          roundNumber: 1,
          orderInRound: 3,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "Which country did Denmark beat 34–27 in Herning to win gold at the 2026 European Men's Handball Championship?",
            da: "Hvilket land slog Danmark 34-27 i Herning i EM-finalen i håndbold for herrer 2026?",
          },
          options: [
            { id: "a", label: { en: "France", da: "Frankrig" } },
            { id: "b", label: { en: "Germany", da: "Tyskland" } },
            { id: "c", label: { en: "Sweden", da: "Sverige" } },
            { id: "d", label: { en: "Spain", da: "Spanien" } },
          ],
          correctOptionId: "b",
          answerText: { en: "Germany", da: "Tyskland" },
          explanation: {
            en: "Denmark claimed their first European title since 2012, with Mathias Gidsel winning MVP and top scorer (68 goals).",
            da: "Danmark vandt sit første EM-guld siden 2012 — og Mathias Gidsel blev både MVP og topscorer med 68 mål.",
          },
          hostReaction: {
            en: "GOLD in Herning! Mathias Gidsel was unstoppable.",
            da: "GULD i Herning! Mathias Gidsel var ikke til at stoppe.",
          },
          reactionMood: "impressed",
        },
        {
          id: "ny26-q04",
          roundNumber: 1,
          orderInRound: 4,
          format: "open_answer",
          points: 1,
          prompt: {
            en: "Who won the 2026 Tour de France — his fifth overall title — while Mads Pedersen took the green jersey?",
            da: "Hvem vandt Tour de France 2026 — sin femte samlede sejr — mens Mads Pedersen tog den grønne trøje?",
          },
          answerText: { en: "Tadej Pogačar", da: "Tadej Pogačar" },
          explanation: {
            en: "Tadej Pogačar won his third consecutive and fifth overall Tour de France, tying the all-time record of five titles.",
            da: "Tadej Pogačar vandt sin tredje Tour i træk og femte i alt, så han tangerer rekorden med fem sejre.",
          },
          hostReaction: {
            en: "Five Tours! Legendary legs, darling.",
            da: "Fem Tour-sejre! Legendariske ben, skat.",
          },
          reactionMood: "impressed",
        },
        {
          id: "ny26-q05",
          roundNumber: 1,
          orderInRound: 5,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "Who became the youngest-ever Formula 1 World Drivers' Champion in 2026 driving for Mercedes?",
            da: "Hvem blev den yngste Formel 1-verdensmester nogensinde i 2026 i en Mercedes?",
          },
          options: [
            { id: "a", label: { en: "Lando Norris", da: "Lando Norris" } },
            { id: "b", label: { en: "Kimi Antonelli", da: "Kimi Antonelli" } },
            { id: "c", label: { en: "Charles Leclerc", da: "Charles Leclerc" } },
            { id: "d", label: { en: "Oscar Piastri", da: "Oscar Piastri" } },
          ],
          correctOptionId: "b",
          answerText: { en: "Kimi Antonelli", da: "Kimi Antonelli" },
          explanation: {
            en: "Kimi Antonelli clinched the 2026 title in Mexico City with four races to spare — Italy's first F1 champion since 1953.",
            da: "Kimi Antonelli sikrede titlen i Mexico City med fire løb igen — Italiens første F1-verdensmester siden 1953.",
          },
          hostReaction: {
            en: "Four races to spare! Now that is fast.",
            da: "Fire løb før tid! Dét kalder jeg fart.",
          },
          reactionMood: "amused",
        },
        {
          id: "ny26-q06",
          roundNumber: 1,
          orderInRound: 6,
          format: "true_false",
          points: 1,
          prompt: {
            en: "True or False: Paris Saint-Germain won the 2026 UEFA Champions League final in Budapest on penalties.",
            da: "Sandt eller falsk: Paris Saint-Germain vandt Champions League-finalen 2026 i Budapest på straffespark.",
          },
          correctBoolean: true,
          answerText: { en: "True", da: "Sandt" },
          explanation: {
            en: "True! PSG beat Arsenal 4–3 on penalties after a 1–1 draw at Budapest's Puskás Aréna on May 30, 2026.",
            da: "Sandt! PSG slog Arsenal 4-3 på straffespark efter 1-1 i Budapest den 30. maj 2026.",
          },
          hostReaction: {
            en: "Penalty shootouts are terrible for my nerves!",
            da: "Straffespark er altså hårdt for nerverne!",
          },
          reactionMood: "skeptical",
        },
      ],
    },

    // =========================================================================
    // ROUND 2 — Music, TV & Red Carpets (6 questions)
    // =========================================================================
    {
      id: "ny26-r2",
      number: 2,
      title: {
        en: "Music, Film & Glitter",
        da: "Musik, Film & Glimmer",
      },
      subtitle: {
        en: "Eurovision, Oscars, Grammys, and box-office hits.",
        da: "Eurovision, Oscars, Grammys og årets store film.",
      },
      introLine: {
        en: "Round two: Music, Film and Glitter. Six pop-culture moments that owned 2026.",
        da: "Runde to: Musik, Film og Glimmer. Seks popkulturelle højdepunkter fra 2026.",
      },
      partyIntroLine: {
        en: "YES DARLING, my favourite round! Roll out the red carpet — it's Music, Film and Glitter!",
        da: "JA, SKAT, min yndlingsrunde! Rul den røde løber ud — tid til Musik, Film og Glimmer!",
      },
      questions: [
        {
          id: "ny26-q07",
          roundNumber: 2,
          orderInRound: 1,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "Which country won the Eurovision Song Contest 2026 in Vienna with the song 'Bangaranga'?",
            da: "Hvilket land vandt Eurovision Song Contest 2026 i Wien med sangen 'Bangaranga'?",
          },
          options: [
            { id: "a", label: { en: "Sweden", da: "Sverige" } },
            { id: "b", label: { en: "Bulgaria", da: "Bulgarien" } },
            { id: "c", label: { en: "Denmark", da: "Danmark" } },
            { id: "d", label: { en: "Italy", da: "Italien" } },
          ],
          correctOptionId: "b",
          answerText: { en: "Bulgaria", da: "Bulgarien" },
          explanation: {
            en: "Bulgaria won Eurovision 2026 with Dara performing 'Bangaranga' in Vienna.",
            da: "Bulgarien vandt Eurovision 2026 i Wien med sangerinden Dara og 'Bangaranga'.",
          },
          hostReaction: {
            en: "Bangaranga! What a Eurovision moment.",
            da: "Bangaranga! Sikke et Eurovision-øjeblik.",
          },
          reactionMood: "impressed",
        },
        {
          id: "ny26-q08",
          roundNumber: 2,
          orderInRound: 2,
          format: "open_answer",
          points: 1,
          prompt: {
            en: "Who represented Denmark at Eurovision 2026 with 'Før vi går hjem' — finishing in a brilliant 7th place?",
            da: "Hvem repræsenterede Danmark ved Eurovision 2026 med 'Før vi går hjem' og fik en flot 7.-plads?",
          },
          answerText: { en: "Søren Torpegaard Lund", da: "Søren Torpegaard Lund" },
          explanation: {
            en: "Søren Torpegaard Lund won Dansk Melodi Grand Prix 2026 and gave Denmark its best Eurovision result since 2013 (243 points).",
            da: "Søren Torpegaard Lund vandt Dansk Melodi Grand Prix 2026 og sikrede Danmarks bedste Eurovision-placering siden 2013.",
          },
          hostReaction: {
            en: "7th place with 243 points — bravo, Denmark!",
            da: "En 7.-plads med 243 point — bravo, Danmark!",
          },
          reactionMood: "impressed",
        },
        {
          id: "ny26-q09",
          roundNumber: 2,
          orderInRound: 3,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "Which artist headlined the historic Super Bowl LX halftime show in February 2026 — AND won Album of the Year at the 2026 Grammys?",
            da: "Hvilken kunstner stod i spidsen for Super Bowl LX halftime show i februar 2026 — OG vandt Album of the Year ved Grammys 2026?",
          },
          options: [
            { id: "a", label: { en: "Kendrick Lamar", da: "Kendrick Lamar" } },
            { id: "b", label: { en: "Bad Bunny", da: "Bad Bunny" } },
            { id: "c", label: { en: "Billie Eilish", da: "Billie Eilish" } },
            { id: "d", label: { en: "Lady Gaga", da: "Lady Gaga" } },
          ],
          correctOptionId: "b",
          answerText: { en: "Bad Bunny", da: "Bad Bunny" },
          explanation: {
            en: "Bad Bunny won Grammy Album of the Year for 'DeBÍ TiRAR MáS FOToS' and became the first artist to headline the Super Bowl halftime show performing primarily in Spanish.",
            da: "Bad Bunny vandt Album of the Year for 'DeBÍ TiRAR MáS FOToS' og blev den første til at headline Super Bowl på primært spansk.",
          },
          hostReaction: {
            en: "Owned February AND the Grammys — icon behaviour!",
            da: "Ejede både Super Bowl og Grammys — ren stjernekraft!",
          },
          reactionMood: "impressed",
        },
        {
          id: "ny26-q10",
          roundNumber: 2,
          orderInRound: 4,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "Which film won Best Picture at the 98th Academy Awards (Oscars 2026)?",
            da: "Hvilken film vandt Oscar for Bedste Film i 2026?",
          },
          options: [
            { id: "a", label: { en: "Sinners", da: "Sinners" } },
            { id: "b", label: { en: "Hamnet", da: "Hamnet" } },
            { id: "c", label: { en: "One Battle After Another", da: "One Battle After Another" } },
            { id: "d", label: { en: "The Odyssey", da: "The Odyssey" } },
          ],
          correctOptionId: "c",
          answerText: { en: "One Battle After Another", da: "One Battle After Another" },
          explanation: {
            en: "One Battle After Another took Best Picture, while Michael B. Jordan won Best Actor (Sinners) and Jessie Buckley won Best Actress (Hamnet).",
            da: "One Battle After Another vandt Bedste Film, Michael B. Jordan vandt Bedste Mandlige Hovedrolle (Sinners) og Jessie Buckley vandt Bedste Kvindelige Hovedrolle (Hamnet).",
          },
          hostReaction: {
            en: "Hope you watched your nominees, honey!",
            da: "Håber I fik set filmene i år, skat!",
          },
          reactionMood: "amused",
        },
        {
          id: "ny26-q11",
          roundNumber: 2,
          orderInRound: 5,
          format: "open_answer",
          points: 1,
          prompt: {
            en: "Which superhero movie became the highest-grossing film worldwide of 2026, earning over $2.5 billion?",
            da: "Hvilken superheltefilm blev verdens mest indtjenende film i 2026 med over 2,5 milliarder dollars?",
          },
          answerText: { en: "Spider-Man: Brand New Day", da: "Spider-Man: Brand New Day" },
          explanation: {
            en: "Spider-Man: Brand New Day topped the 2026 global box office ahead of The Odyssey (~$1.8B) and Toy Story 5 (~$1.15B).",
            da: "Spider-Man: Brand New Day toppede året foran The Odyssey og Toy Story 5.",
          },
          hostReaction: {
            en: "Two point five billion! My boa could use that budget.",
            da: "To komma fem milliarder! Det budget gad jeg godt have.",
          },
          reactionMood: "amused",
        },
        {
          id: "ny26-q12",
          roundNumber: 2,
          orderInRound: 6,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "Which Danish film won Best Danish Film at the 2026 Robert Awards (43rd ceremony)?",
            da: "Hvilken dansk film vandt Årets Danske Spillefilm ved Robert-prisen 2026?",
          },
          options: [
            { id: "a", label: { en: "Pigen med nålen", da: "Pigen med nålen" } },
            { id: "b", label: { en: "Det andet offer", da: "Det andet offer" } },
            { id: "c", label: { en: "Druk", da: "Druk" } },
            { id: "d", label: { en: "Jagten", da: "Jagten" } },
          ],
          correctOptionId: "b",
          answerText: { en: "Det andet offer (Second Victims)", da: "Det andet offer" },
          explanation: {
            en: "Zinnini Elkington's 'Det andet offer' won Best Film, Best Director, and Best Screenplay — while 'Pigen med nålen' took 8 craft/acting awards.",
            da: "Zinnini Elkingtons 'Det andet offer' vandt Bedste Film, Instruktør og Manuskript — mens 'Pigen med nålen' vandt hele 8 Robert-priser.",
          },
          hostReaction: {
            en: "Tricky one if you guessed Pigen med nålen!",
            da: "En lille fælde hvis nogen gættede Pigen med nålen!",
          },
          reactionMood: "skeptical",
        },
      ],
    },

    // =========================================================================
    // ROUND 3 — World News, Denmark & Space (6 questions)
    // =========================================================================
    {
      id: "ny26-r3",
      number: 3,
      title: {
        en: "Headlines & History",
        da: "Overskrifter & Historie",
      },
      subtitle: {
        en: "Politics, the Moon, eclipses, and Nobel prizes.",
        da: "Politik, månen, solformørkelse og Nobelpriser.",
      },
      introLine: {
        en: "Round three: Headlines and History. Six big moments that defined 2026.",
        da: "Runde tre: Overskrifter og Historie. Seks store øjeblikke der prægede 2026.",
      },
      partyIntroLine: {
        en: "Oh honey, round three is huge! Elections, rockets, and eclipses — let's see who watched the news!",
        da: "Åh søde, runde tre er stor! Valg, raketter og solformørkelse — hvem har fulgt med?",
      },
      questions: [
        {
          id: "ny26-q13",
          roundNumber: 3,
          orderInRound: 1,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "In which month was Denmark's snap general election (folketingsvalg) held in 2026?",
            da: "I hvilken måned blev der afholdt folketingsvalg i Danmark i 2026?",
          },
          options: [
            { id: "a", label: { en: "January", da: "Januar" } },
            { id: "b", label: { en: "March", da: "Marts" } },
            { id: "c", label: { en: "June", da: "Juni" } },
            { id: "d", label: { en: "November", da: "November" } },
          ],
          correctOptionId: "b",
          answerText: { en: "March (March 24, 2026)", da: "Marts (24. marts 2026)" },
          explanation: {
            en: "The Danish general election was held on March 24, 2026, followed by a new four-party minority coalition led by Mette Frederiksen in June.",
            da: "Folketingsvalget blev holdt den 24. marts 2026, og en ny regering med S, SF, R og M tiltrådte den 3. juni.",
          },
          hostReaction: {
            en: "What a spring in Danish politics!",
            da: "Sikke et forår i dansk politik!",
          },
          reactionMood: "welcoming",
        },
        {
          id: "ny26-q14",
          roundNumber: 3,
          orderInRound: 2,
          format: "open_answer",
          points: 1,
          prompt: {
            en: "What was the name of NASA's historic crewed lunar flyby mission that launched in April 2026?",
            da: "Hvad hed NASA's historiske bemandede månemission, der blev opsendt i april 2026?",
          },
          answerText: { en: "Artemis II", da: "Artemis II" },
          explanation: {
            en: "Launching April 1, 2026, Artemis II sent Reid Wiseman, Victor Glover, Christina Koch, and Jeremy Hansen on a 10-day trip around the Moon.",
            da: "Artemis II blev opsendt 1. april 2026 og sendte fire astronauter på en 10 dages rejse rundt om Månen.",
          },
          hostReaction: {
            en: "To the Moon and back — literally!",
            da: "Til Månen og tilbage — helt bogstaveligt!",
          },
          reactionMood: "impressed",
        },
        {
          id: "ny26-q15",
          roundNumber: 3,
          orderInRound: 3,
          format: "true_false",
          points: 1,
          prompt: {
            en: "True or False: The total solar eclipse on August 12, 2026 crossed Greenland, western Iceland, and northern Spain.",
            da: "Sandt eller falsk: Den totale solformørkelse den 12. august 2026 gik over Grønland, det vestlige Island og det nordlige Spanien.",
          },
          correctBoolean: true,
          answerText: { en: "True", da: "Sandt" },
          explanation: {
            en: "True! It was the first total solar eclipse to cross mainland Europe since 1999, coinciding with the Perseid meteor shower.",
            da: "Sandt! Det var den første totale solformørkelse over det europæiske fastland siden 1999.",
          },
          hostReaction: {
            en: "Pure cosmic drama in the sky!",
            da: "Rent kosmisk drama på himlen!",
          },
          reactionMood: "welcoming",
        },
        {
          id: "ny26-q16",
          roundNumber: 3,
          orderInRound: 4,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "Who was named TIME's 2026 Person of the Year?",
            da: "Hvem blev kåret som TIME's Person of the Year 2026?",
          },
          options: [
            { id: "a", label: { en: "Sam Altman", da: "Sam Altman" } },
            { id: "b", label: { en: "Dario Amodei", da: "Dario Amodei" } },
            { id: "c", label: { en: "Taylor Swift", da: "Taylor Swift" } },
            { id: "d", label: { en: "Jensen Huang", da: "Jensen Huang" } },
          ],
          correctOptionId: "b",
          answerText: { en: "Dario Amodei", da: "Dario Amodei" },
          explanation: {
            en: "TIME selected Anthropic co-founder and CEO Dario Amodei for his central role in AI development and safety debates.",
            da: "TIME valgte Anthropic-stifter og CEO Dario Amodei for hans rolle i AI-udviklingen og debatten om AI-sikkerhed.",
          },
          hostReaction: {
            en: "The year AI really stole the front page!",
            da: "Året hvor AI for alvor tog forsiden!",
          },
          reactionMood: "amused",
        },
        {
          id: "ny26-q17",
          roundNumber: 3,
          orderInRound: 5,
          format: "open_answer",
          points: 1,
          prompt: {
            en: "Which Canadian poet and essayist won the 2026 Nobel Prize in Literature?",
            da: "Hvilken canadisk forfatter og poet vandt Nobelprisen i litteratur 2026?",
          },
          answerText: { en: "Anne Carson", da: "Anne Carson" },
          explanation: {
            en: "Anne Carson was honored for her inventive oeuvre blending modern literature and classical traditions.",
            da: "Anne Carson blev hædret for sit nyskabende forfatterskab i dialog med den klassiske tradition.",
          },
          hostReaction: {
            en: "Extra champagne to anyone who nailed that one!",
            da: "Ekstra bobler til dem, der ramte den!",
          },
          reactionMood: "impressed",
        },
        {
          id: "ny26-q18",
          roundNumber: 3,
          orderInRound: 6,
          format: "open_answer",
          points: 1,
          prompt: {
            en: "Who won Season 19 of X Factor Denmark in April 2026 (mentored by Benjamin Hav)?",
            da: "Hvem vandt X Factor Danmark sæson 19 i april 2026 (med Benjamin Hav som dommer)?",
          },
          answerText: { en: "Hugo A", da: "Hugo A" },
          explanation: {
            en: "Hugo A took the victory in the Danish X Factor final on April 10, 2026.",
            da: "Hugo A løb med sejren i den danske X Factor-finale den 10. april 2026.",
          },
          hostReaction: {
            en: "Big applause for Friday night TV!",
            da: "Stort bifald til fredagsunderholdningen!",
          },
          reactionMood: "welcoming",
        },
      ],
    },

    // =========================================================================
    // ROUND 4 — 2026 Numbers & Grand Finale (7 questions -> 25 total!)
    // =========================================================================
    {
      id: "ny26-r4",
      number: 4,
      title: {
        en: "2026 Numbers & Finale",
        da: "Tal fra 2026 & Finale",
      },
      subtitle: {
        en: "Closest guesses crown tonight's New Year's champion!",
        da: "Tætte gæt kårer aftenens nytårsvinder!",
      },
      introLine: {
        en: "Round four: the 2026 Numbers Finale! Seven last questions to decide the crown.",
        da: "Runde fire: Tal fra 2026 og Den Store Finale! Syv sidste spørgsmål afgør sejren.",
      },
      partyIntroLine: {
        en: "DRUMROLL PLEASE! Seven final questions to crown our 2026 New Year's champions!",
        da: "TROMMEHVIRVEL, TAK! Syv sidste spørgsmål der kårer nytårets mestre!",
      },
      questions: [
        {
          id: "ny26-q19",
          roundNumber: 4,
          orderInRound: 1,
          format: "numerical",
          points: 1,
          prompt: {
            en: "How many total medals did Norway win at the 2026 Winter Olympics in Milano Cortina?",
            da: "Hvor mange medaljer i alt vandt Norge ved Vinter-OL 2026 i Milano Cortina?",
          },
          correctNumber: 41,
          numberUnit: { en: "medals", da: "medaljer" },
          answerText: { en: "41 medals", da: "41 medaljer" },
          explanation: {
            en: "Norway topped the medal table with 18 gold, 12 silver, and 11 bronze — a Winter Olympics record of 41 medals.",
            da: "Norge toppede medaljetabellen med 18 guld, 12 sølv og 11 bronze — rekord på hele 41 medaljer.",
          },
          hostReaction: {
            en: "Forty-one! Norway just loves winter too much.",
            da: "Enogfyrre! Norge er altså umulige på ski.",
          },
          reactionMood: "amused",
        },
        {
          id: "ny26-q20",
          roundNumber: 4,
          orderInRound: 2,
          format: "numerical",
          points: 1,
          prompt: {
            en: "How many goals did Mathias Gidsel score to finish top scorer at EHF Euro 2026?",
            da: "Hvor mange mål scorede Mathias Gidsel som topscorer ved håndbold-EM 2026?",
          },
          correctNumber: 68,
          numberUnit: { en: "goals", da: "mål" },
          answerText: { en: "68 goals", da: "68 mål" },
          explanation: {
            en: "Gidsel scored 68 goals as Denmark defeated Germany 34–27 to lift the European trophy.",
            da: "Gidsel nettede hele 68 gange på vejen mod Danmarks EM-guld mod Tyskland.",
          },
          hostReaction: {
            en: "Sixty-eight goals! Pure handball royalty.",
            da: "Otteogtres mål! Ren håndbold-royalty.",
          },
          reactionMood: "impressed",
        },
        {
          id: "ny26-q21",
          roundNumber: 4,
          orderInRound: 3,
          format: "numerical",
          points: 1,
          prompt: {
            en: "How many points did Søren Torpegaard Lund score in the Eurovision 2026 Grand Final for Denmark?",
            da: "Hvor mange point fik Søren Torpegaard Lund i Eurovision-finalen 2026 for Danmark?",
          },
          correctNumber: 243,
          numberUnit: { en: "points", da: "point" },
          answerText: { en: "243 points", da: "243 point" },
          explanation: {
            en: "With 'Før vi går hjem', Denmark scored 243 points to finish 7th overall in Vienna.",
            da: "Med 'Før vi går hjem' fik Danmark 243 point og sluttede på en flot 7.-plads.",
          },
          hostReaction: {
            en: "Give the point to whoever guessed closest!",
            da: "Point til det bord, der var tættest på!",
          },
          reactionMood: "welcoming",
        },
        {
          id: "ny26-q22",
          roundNumber: 4,
          orderInRound: 4,
          format: "numerical",
          points: 1,
          prompt: {
            en: "What is the standard 2026 Storebælt Bridge car toll (in DKK) with automatic Bizz / license-plate payment?",
            da: "Hvad koster det i 2026 at køre over Storebæltsbroen i personbil med automatisk betaling (Bizz/nummerplade)?",
          },
          correctNumber: 205,
          numberUnit: { en: "DKK", da: "kr." },
          answerText: { en: "205 DKK", da: "205 kr." },
          explanation: {
            en: "The 2026 toll for a standard car (3–6 m) is 205 DKK via automatic payment (235 DKK by card/cash).",
            da: "Prisen i 2026 for en almindelig personbil er 205 kr. med automatisk betaling (235 kr. med kort/kontant).",
          },
          hostReaction: {
            en: "Every Dane who drove to Jutland knows that feeling!",
            da: "Alle, der har kørt over bæltet i år, mærkede den!",
          },
          reactionMood: "amused",
        },
        {
          id: "ny26-q23",
          roundNumber: 4,
          orderInRound: 5,
          format: "numerical",
          points: 1,
          prompt: {
            en: "How many seats did the Social Democrats (Socialdemokratiet) win in Denmark's March 2026 election?",
            da: "Hvor mange mandater fik Socialdemokratiet ved folketingsvalget i marts 2026?",
          },
          correctNumber: 38,
          numberUnit: { en: "seats", da: "mandater" },
          answerText: { en: "38 seats", da: "38 mandater" },
          explanation: {
            en: "Socialdemokratiet remained the largest party with 38 seats (21.85% of the vote) in the 179-seat Folketing.",
            da: "Socialdemokratiet blev fortsat størst med 38 mandater (21,85 % af stemmerne).",
          },
          hostReaction: {
            en: "Tough quiz territory — closest guess steals it!",
            da: "Svært tal — tætteste gæt snupper pointet!",
          },
          reactionMood: "skeptical",
        },
        {
          id: "ny26-q24",
          roundNumber: 4,
          orderInRound: 6,
          format: "multiple_choice",
          points: 1,
          prompt: {
            en: "Who won the 2026 Wimbledon men's singles title?",
            da: "Hvem vandt herresingle ved Wimbledon 2026?",
          },
          options: [
            { id: "a", label: { en: "Carlos Alcaraz", da: "Carlos Alcaraz" } },
            { id: "b", label: { en: "Jannik Sinner", da: "Jannik Sinner" } },
            { id: "c", label: { en: "Alexander Zverev", da: "Alexander Zverev" } },
            { id: "d", label: { en: "Novak Djokovic", da: "Novak Djokovic" } },
          ],
          correctOptionId: "b",
          answerText: { en: "Jannik Sinner", da: "Jannik Sinner" },
          explanation: {
            en: "Jannik Sinner defeated Alexander Zverev in the final; Linda Nosková won the women's singles crown.",
            da: "Jannik Sinner slog Alexander Zverev i finalen, mens Linda Nosková vandt damesingle.",
          },
          hostReaction: {
            en: "Game, set, match — one final question left!",
            da: "Game, set, match — ét sidste spørgsmål tilbage!",
          },
          reactionMood: "welcoming",
        },
        {
          id: "ny26-q25",
          roundNumber: 4,
          orderInRound: 7,
          format: "numerical",
          points: 1,
          prompt: {
            en: "Final question! How many days long was the Artemis II crewed mission around the Moon?",
            da: "Sidste spørgsmål! Hvor mange dage varede den bemandede Artemis II-mission rundt om Månen?",
          },
          correctNumber: 10,
          numberUnit: { en: "days", da: "dage" },
          answerText: { en: "10 days", da: "10 dage" },
          explanation: {
            en: "The historic Artemis II flight test sent four astronauts around the Moon and safely home over 10 days. Happy New Year!",
            da: "Den historiske Artemis II-flyvning sendte fire astronauter rundt om Månen og sikkert hjem på 10 dage. Godt nytår!",
          },
          hostReaction: {
            en: "Pens down, glasses UP — happy New Year, 2027!",
            da: "Kuglepennene ned, glassene OP — godt nytår!",
          },
          reactionMood: "impressed",
        },
      ],
    },
  ],
};
