# Att göra längre fram

Arbetssätt: allt nytt läggs först i betan och släpps först när Kitty har sagt ja.

## Så fungerar det
- **Dagar:** ett dokument i `days` ersätter hela arkivdagen (`S.days = {...ARCH.days, ...LIVE.days}`). Första gången en dag skrivs följer arkivets fält med; därefter skickas bara fälten som ändrats.
- **Veckor** räknas i hela dagar (`weekIdx`, `Math.round` på dagarna), annars hamnar dagar i fel vecka under sommartid. Testa med `TZ=Europe/Stockholm`.
- **Dagens datum** räknas alltid i svensk tid (`seDate`).
- **Årsmål** ligger per år i `goalsY`. Poäng och veckomål finns i två perioder: grundinställningen och `periods` (från 2027-01-01).
- **Logga:** morgonen gäller valt datum, resten dagen före.
- Inget kan sparas förrän all data är hämtad, så att en halv dag aldrig skriver över en hel.

## Nästa
- Anpassa Översikt, Träning, Mat och Inställningar för telefonen.
- Testa Garmin-importen med en riktig CSV-export.
- Kolla Hal Higdon-programmets distanser mot originalet.
- Kalibrera förbrukningen mot viktkurvan på 3–4 vanliga veckor från mitten av januari 2027.
- Vikt-kortet: Årssnitt och Mål årssnitt på samma rad.
- Nikotinfria dagar: visa andelen i procent.
- Färgen för guld på poängstapeln liknar gult.
- Färgerna i kalendern och teckenförklaringarna.
