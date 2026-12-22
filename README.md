# Fitness

Min tränings- och hälsologg, med löpning i fokus.

- Beta (nästa version att testa): https://kittykatten.github.io/fitness/beta/
- Appen: https://kittykatten.github.io/fitness/ (släpps när betan är godkänd)
- Data sparas i Firebase (Firestore) under det inloggade Google-kontot, i samma projekt som Bokhyllan. **Ingen hälsodata och inga personliga mål ligger i det här repot, som är publikt.** Datafiler (`fitness-*.json`) får aldrig checkas in.
- Säkerhetskopia: Inställningar → Data → Ladda ner säkerhetskopia. Samma fil går att läsa in igen.

Versioner: [CHANGELOG.md](CHANGELOG.md). Önskemål och hur saker fungerar: [TODO.md](TODO.md). Versionsnumret syns längst ner under Inställningar.

## Filer

- `beta/` – nästa version under test (samma data). Släpps genom att kopieras till roten utan beta-märkningen (BETA-etiketten, `../`-sökvägarna, "beta" i titel, manifest och version, och cachenamnet `fitness-beta-`). Rotens `sw.js` får bara rensa cachar som börjar med `fitness-` men inte `fitness-beta-`: Bokhyllan ligger på samma adress och har egna. Betan byter bara byggnummer (b74, b75 …) medan den testas; versionsnumret sätts när den släpps.
- `index.html` – tills vidare en länk till betan
- `data/lmv.json` – Livsmedelsverkets värden per 100 g: namn, kcal, fett, kolhydrat, protein
- `sw.js`, `manifest.webmanifest`, `icons/` – gör att appen kan installeras på telefonen

## Databasen

Allt ligger under `users/<uid>/fitness/data/`:

| Dokument | Innehåll |
|---|---|
| `app/settings` | alla inställningar, årsmål per år i `goalsY` |
| `app/foods`, `app/meals`, `app/boxes` | livsmedel, sparade måltider, matlådor i kyl/frys |
| `app/hist` | löpning år för år före 2026 |
| `archive/2026` | dagar och pass från arket |
| `days/<datum>`, `sessions/<id>` | det som loggas i appen |

Regel i Firestore (inuti `match /databases/{database}/documents { … }`):

```
match /users/{uid}/fitness/{document=**} {
  allow read, write: if request.auth != null && request.auth.uid == uid;
}
```
