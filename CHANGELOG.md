# Versionshistorik

Versionsnumret syns längst ner under **Inställningar**. Allt nytt testas i betan innan det släpps.

## Beta b76 – 22 december 2026

- På datorn ser appen ut som den gamla igen: Logga, sidhuvud, meny och typsnitt. De stora knapparna finns bara på telefonen.
- Kopiera och klistra in-lösningen för kaloriuppskattning är borttagen. Uppskatta och Foto saknas tills de kan byggas in på riktigt.

## Beta b75 – 22 december 2026

- Logga: stora fält och knappar bara på telefonen, kompakt på datorn.
- Fritext: en knapp, Uppskatta, i stället för två. Den kopierar frågan till Claude och öppnar en ruta för svaret.

## Beta b74 – 22 december 2026

Första versionen som egen app (tidigare ett artefakt i Claude, till och med beta 73).

- Inloggning med Google och data i Firestore. Går att installera på telefonen och att använda offline.
- Datafilen läses in vid första starten och jämförs med databasen efteråt. Säkerhetskopia under Inställningar → Data.
- Logga är omgjord för telefonen: stora fält och knappar, menyn längst ner. Tryck på ett valt alternativ igen för att ta bort det. Orimliga värden sparas inte.
- Dagens datum räknas alltid i svensk tid och följer med när appen är öppen över midnatt.
- Uppskatta med Claude: kopiera frågan och klistra in svaret i stället för den inbyggda knappen, som bara fungerar i ett artefakt.
- Konfettin är borttagen. Guldstjärnan visas i poängkortet.
