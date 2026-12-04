# sculpt.no

Nettsiden til Sculpt, Ester Svindlands firma i Flekkefjord, som lager
gravidskulpturer og andre personlige skulpturer av ekte mennesker, 3D-skannet
og ferdigstilt for hånd. Alt på [sculpt.no](https://sculpt.no) bygges fra
filene her.

## Slik endrer du siden

Teksten på hver side står i en egen fil i `src/content/pages/no/`, og bildene
ligger i `src/assets/images/`. En endring kan gjøres rett i nettleseren her på
GitHub, eller du kan be et AI-verktøy gjøre den for deg. Reglene verktøyet
følger står i [AGENTS.md](AGENTS.md).

Når en endring kommer inn i `main`, bygges siden på nytt, testene sjekker den,
og den er på nett etter et par minutter. Det finnes ingen forhåndsvisning
først. Går noe galt, kommer det en e-post, og sculpt.no blir stående som den
var.

Datoene under «Tider og steder» hentes fra kalenderen din hver natt, så de
trenger ingen endring her.

Hvordan du logger inn, endrer tekst og bilder, ber om hjelp fra et AI-verktøy
og angrer en endring står i [veiledningen](docs/vedlikehold.md).

## Hvordan siden er laget

Bygget med [Astro](https://astro.build) som ren HTML og CSS. Tre små skript
åpner menyen på mobil, legger piler på bildestripen på forsiden for mus, og
viser et galleribilde i full størrelse. Uten dem vises hele menyen, stripen
kan fortsatt rulles og galleriet viser bildene.

Skrifter og bilder ligger på siden selv, så et besøk henter ingenting fra andre
nettsteder.

## Lisens

MIT for koden. Tekstene og bildene tilhører Ester Svindland og er ikke dekket av
den.
