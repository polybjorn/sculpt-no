# sculpt.no

Nettsiden til Sculpt, Ester Svindlands firma (Sculpt Svindland ENK) i
Flekkefjord. Ester eier repoet og ber om endringer på norsk. Det som står her
gjelder for alle AI-verktøy som jobber i repoet.

## Å jobbe med Ester

- Ester er ikke utvikler. Svar på norsk, med vanlige ord, og si hvilken side
  du endret, ikke hvilken fil.
- Spør hun om råd, svar uten å endre noe. Endre bare når hun ber om det.
- Ber hun deg angre en endring, finn den i historikken og lag en ny endring
  som setter det tilbake. Den venter på «publiser» som alle andre endringer.
- Limer hun inn en e-post om en feilet publisering, finn feilen med
  `npm test` og rett den.

## Teksten er Esters

- Endre bare det Ester ber om, og ordrett slik hun skriver det. Resten av
  teksten blir stående tegn for tegn: ingen omskriving, ingen "forbedring",
  ingen rettede skrivefeil, ingen endret tegnsetting eller anførselstegn, med
  mindre hun ber om det.
- Er du usikker på hvilken setning hun mener, eller om noe annet må endres for
  at det skal henge sammen, spør henne før du endrer.
- Fortell kort hva som er endret, med teksten før og etter.

## Hvor ting ligger

Hver side er én fil i `src/content/pages/no/`:

| Adresse | Fil |
| --- | --- |
| `/` (forsiden) | `home.md` |
| `/prosessen` | `process.md` |
| `/priser` | `prices.md` |
| `/tid-og-sted` | `schedule.md` |
| `/om-oss` | `about.md` |
| `/kontakt` | `contact.md` |
| `/gallerigravidskulpturer` | `gallery-pregnancy.md` |
| `/galleriskulpturer` | `gallery-other.md` |

- `title` og `description` øverst i fila er sidetittelen og beskrivelsen
  Google viser. Tittelen får " | Sculpt" lagt til av seg selv, så den skal
  ikke stå i fila, og hele tittelen må holde seg under 60 tegn.
- Menynavn, knapper og faste tekster i bunnen av siden står i
  `src/i18n/ui/no.json`. E-post, telefon og lenker til Instagram og Facebook
  står i `src/i18n/pages.js`.
- Lenker mellom sidene skrives som `[Ta kontakt]({{contactPage}})`, med
  `{{processPage}}`, `{{pricesPage}}`, `{{schedulePage}}`,
  `{{galleryPregnancyPage}}` og `{{galleryOtherPage}}` for de andre. Ikke skriv
  adressen rett inn.
- Linjer som `<div class="split">` og `</div>`, med en tom linje før og etter,
  deler siden i seksjoner og bestemmer oppsettet. La dem stå.

## Bilder

Bildene ligger i `src/assets/images/` og settes inn i sidefila som
`![Beskrivelse av bildet](../../../assets/images/navn.webp)`. Beskrivelsen
leses opp for blinde og skal si hva bildet viser. Et nytt bilde er WebP eller
JPG på høyst 2000 piksler på den lengste siden. Bytter Ester et bilde, legg
det nye inn under et nytt navn, pek lenken dit og slett det gamle hvis ingen
annen side bruker det.

Nye bilder kommer slik de kom fra kameraet:

- I Claude-appen på datamaskinen drar Ester bildet inn i samtalen eller sier
  hvor det ligger på maskinen hennes. Kopier det fra den plassen.
- I Claude på nettet laster hun det opp på GitHub først, og det havner da
  øverst i repoet. Hent `main` (`git fetch origin main`) og se der før du
  sier at bildet mangler.
- Er bildet en HEIC-fil som ikke lar seg lese, be henne sende det som JPEG.

Gjør bildet om til WebP med `sharp`, som følger med Astro, legg det i
`src/assets/images/` med et beskrivende navn, og slett originalen og et
byttet bilde som ingen annen side bruker.

## Skannedagene

Datoene på `/tid-og-sted` hentes fra Esters kalender hver natt og hver gang
siden publiseres, ikke fra noen fil. Linjene `<!-- scan-days -->` og
`<!-- scan-days Oslo -->` i `schedule.md` sier hvor datoene settes inn, og skal
stå. En dag i kalenderen hører til en by når byens navn står som et eget ord i
tittelen. Lenken til kalenderen er hemmelig og ligger som `SCAN_DAYS_ICS` under
Settings, Secrets and variables, Actions. Den skal aldri inn i en fil eller en
melding.

## En endring er ferdig når `npm test` går gjennom

Kjør `npm ci` én gang, så `npm test`, som bygger siden og sjekker den, før
du sier at endringen er ferdig. Siden publiseres ikke hvis testene feiler.

## Domenet og søkemotorene

`launched` i `src/site.js` er bryteren mellom forhåndsvisningen og den ekte
siden. `true` bygger for https://sculpt.no, uten `base`, med sitemap og uten
`noindex`. Sett ikke `site` eller `base` for hånd andre steder, og fjern ikke
`noindex`-logikken i `src/layouts/Layout.astro`: halvveis byttet fører til at
Google enten ikke viser siden, eller viser en kopi.

## Publisering

Ester publiserer ved å si «publiser». Gjør endringen, kjør `npm test`, vis
henne hva som er endret, og vent. Først når hun sier «publiser», eller ber
om å publisere med andre ord, committer du og pusher rett til `main`. Aldri
før, og aldri en egen gren eller en pull request som hun må flette inn selv.

I Claude på nettet står økten på en egen gren. Hent da `main` inn i den
først (`git fetch origin main` og `git rebase origin/main`), kjør `npm test`
igjen, og push resultatet til `main` (`git push origin HEAD:main`).

En endring på `main` publiseres av `.github/workflows/deploy.yml` etter at
testene har gått gjennom. Det finnes ingen forhåndsvisning først, så det som
pushes til `main` er på nett etter et par minutter. Ikke endre
`deploy.yml`.

## Kode og utseende

Astro, ren CSS i `src/styles/global.css`, og tre små skript i `src/scripts/`.
Sikkerhetsreglene (CSP) i `Layout.astro` stopper skript og stil skrevet rett
inn i HTML, så `<script>`, `<style>`, `style="..."` og `onclick=` virker ikke.
Hold deg til det Ester ber om, og ikke oppdater pakker eller flytt filer uten
at hun har bedt om det.
