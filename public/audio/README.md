# Quiz Night — Audio Assets (`public/audio`)

Her ligger forudgenererede lydklip (f.eks. MP3 fra ElevenLabs eller en stemmeskuespiller), så Quiz Night kan afspille dem direkte uden at være låst til én bestemt stemmeudbyder.

## Sådan virker det

1. Appen indlæser `public/audio/manifest.json` ved start.
2. Når Henrik skal sige en replik, slår `HybridVoiceProvider` først **clipKey** op i `manifest.json`.
   - **Findes klippet:** Afspilles den rigtige lydfil med det samme.
   - **Findes klippet ikke (eller fejler det):** Falder appen automatisk tilbage til browserens indbyggede oplæsning (`Web Speech API`), så quizzen altid kører videre uden fejl.
3. Ingen API-nøgler eller betalte kald bruges under selve spillet.

## Navngivning af clipKeys

Format: `<henrikId>/<locale>/<scope>/<clipName>`

Eksempler for **Party Henrik** på **Fredagsstamgæsten**:
- `party/da/host/greeting`
- `party/da/host/soundCheck`
- `party/da/host/timeUp`
- `party/da/the-friday-regular/intro`
- `party/da/the-friday-regular/r1-intro`
- `party/da/the-friday-regular/fr-q01-prompt`
- `party/da/the-friday-regular/fr-q01-reveal`
- `party/da/the-friday-regular/r1-summary`

Tilsvarende findes de engelske versioner under `party/en/...`.

## Eksempel på `manifest.json` med en testfil

```json
{
  "version": 1,
  "clips": {
    "party/da/host/soundCheck": {
      "path": "/audio/party/da/host/soundCheck.mp3",
      "source": "elevenlabs:audition-take-1"
    },
    "party/en/host/soundCheck": {
      "path": "/audio/party/en/host/soundCheck.mp3",
      "source": "elevenlabs:audition-take-1"
    }
  }
}
```

## Fremtidig CDN / cloud storage

Når vi får mange quizzer og alle 5 Henriks, kan hele mappen flyttes til Cloudflare R2 eller Supabase Storage ved blot at sætte miljøvariablen `NEXT_PUBLIC_AUDIO_BASE_URL` (ingen kodeændringer i selve quizzen).
