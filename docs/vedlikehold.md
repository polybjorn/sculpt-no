# Vedlikehold av sculpt.no

Slik holder du nettsiden ved like selv. Siden bygges fra filene i dette repoet
på GitHub, og alt du endrer i `main` er på sculpt.no etter et par minutter.

## 1. Første innlogging

1. Gå til <https://github.com/password_reset> og skriv inn e-postadressen
   kontoen er laget med. Åpne e-posten fra GitHub og velg et nytt passord.
2. Logg inn på <https://github.com>.
3. Slå på totrinnsbekreftelse: klikk bildet ditt øverst til høyre, Settings,
   Password and authentication, Enable two-factor authentication. Skann
   QR-koden med en app på telefonen (GitHub Mobile, Microsoft Authenticator
   eller Google Authenticator) og skriv inn koden appen viser.
4. GitHub viser så en liste med gjenopprettingskoder (recovery codes). Last dem
   ned, skriv dem ut og legg arket et trygt sted. Mister du telefonen, er de
   eneste veien inn på kontoen.

## 2. Endre en tekst i nettleseren

1. Åpne repoet og gå til `src/content/pages/no/`. Hver side er én fil:

   | Side | Fil |
   | --- | --- |
   | Forsiden | `home.md` |
   | Prosessen | `process.md` |
   | Priser | `prices.md` |
   | Tider og steder | `schedule.md` |
   | Om meg | `about.md` |
   | Kontakt | `contact.md` |
   | Gravidskulptur | `gallery-pregnancy.md` |
   | Andre skulpturer | `gallery-other.md` |

2. Åpne fila og trykk blyanten (Edit this file) øverst til høyre.
3. Endre teksten. La linjer som `<div class="...">`, `</div>` og
   `<!-- scan-days -->` stå som de er; de bestemmer oppsettet.
4. Trykk Commit changes, velg «Create a new branch for this commit and start a
   pull request», og trykk Propose changes og så Create pull request.

Testene sjekker at teksten på siden er den du har godkjent, så en ren
tekstendring gjør at testen under pull requesten blir rød. Det er ventet: be
et AI-verktøy (punkt 4) om å oppdatere testen med den samme endringen, eller
gjør hele endringen med et AI-verktøy fra starten. Når alle sjekkene er grønne,
trykk Merge pull request.

## 3. Bytte et bilde

1. Gjør bildet klart: JPG eller WebP, høyst 2000 piksler på den lengste siden.
2. Gå til `src/assets/images/`, trykk Add file, Upload files, og last det opp
   under et nytt navn uten mellomrom eller æøå, for eksempel
   `gravid-hvit-2027.jpg`.
3. Åpne sidefila der bildet skal stå og bytt filnavnet i lenken, for eksempel
   `![Hvit gravidskulptur på en marmorplate](../../../assets/images/gravid-hvit-2027.jpg)`.
   Teksten i klammene leses opp for blinde, så skriv hva bildet viser.
4. Lagre som i punkt 2, med en pull request.

## 4. Be et AI-verktøy om en endring

To verktøy kan endre repoet for deg:

- **Copilot på GitHub** (Copilot Pro, i abonnement hos GitHub): åpne repoet,
  trykk Copilot-ikonet og velg agenten, eller lag en issue og sett Copilot som
  ansvarlig.
- **Claude Code på nett** (<https://claude.ai/code>, med et Claude-abonnement):
  koble til GitHub-kontoen og velg dette repoet.

Begge leser `AGENTS.md`, som sier at teksten din skal stå urørt utenom det du
ber om, hvor alt ligger, og at testene må gå gjennom. Skriv det du vil ha,
for eksempel:

> På siden Tider og steder, under Flekkefjord: bytt «Vi tilstreber å få til
> skanning av deg innenfor en uke av ønsket tidspunkt.» med «Vi tilstreber å få
> til skanning av deg innenfor to uker av ønsket tidspunkt.» Ikke endre noe
> annet. Kjør `npm test` og lag en pull request.

Verktøyet lager en pull request. Les endringen under Files changed: rødt er det
som går ut, grønt er det som kommer inn. Stemmer det, og sjekkene er grønne,
trykk Merge pull request. Stemmer det ikke, skriv hva som er feil i en kommentar
eller lukk pull requesten.

## 5. Når publiseringen feiler

Du får en e-post fra GitHub med «Run failed: Deploy to GitHub Pages». Under
fanen Actions i repoet står kjøringen med et rødt kryss, og der står det hva
som feilet. sculpt.no blir stående på siste versjon som virket, så besøkende
merker ingenting.

Står det at kalenderen ikke kunne leses, er siden publisert likevel, men med
datoene fra forrige gang. Sjekk at kalenderen fortsatt er delt (punkt 8).

## 6. Angre en endring

Åpne pull requesten som gjorde endringen (fanen Pull requests, Closed) og
trykk Revert nederst. Det lager en ny pull request som setter alt tilbake;
trykk Merge pull request på den. Det finnes ingen forhåndsvisning før
endringen er flettet inn, så les endringen nøye før du trykker Merge.

## 7. Domenet og e-posten

Domenet sculpt.no og e-posten post@sculpt.no ligger hos Domeneshop
(<https://domene.shop>). Domenet fornyes én gang i året, og fakturaen kommer på
e-post. Betal den i tide: et domene som ikke fornyes slutter å virke, og da
forsvinner både nettsiden og e-posten.

Koblingen mellom domenet og GitHub står under Settings, Pages i repoet, og hos
Domeneshop under DNS. Endre ingen av dem uten å vite hva det gjør.

## 8. Kalenderlenken

Datoene under Tider og steder hentes hver natt fra kalenderen du har delt fra
Outlook. Lenken er hemmelig, fordi den kan vise e-postadressen din, og ligger
under Settings, Secrets and variables, Actions, som `SCAN_DAYS_ICS`. Lager du
en ny delingslenke i Outlook, trykk blyanten ved `SCAN_DAYS_ICS` og lim inn den
nye. En dag hører til en by når byens navn står i tittelen på avtalen, for
eksempel «Skanning Oslo».
