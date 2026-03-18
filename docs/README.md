# Dokumentatsioon

See kaust koondab projekti ärilised ja tehnilised dokumendid.

## Soovituslik dokistruktuur

- `IMPLEMENTATION_PLAN.md` - teostusplaan faaside kaupa
- `ARCHITECTURE.md` - arhitektuuriotsused ja põhjendused
- `BUSINESS_RULES.md` - ärireeglid ja lühendite sõnastik
- `CALCULATOR_LOGIC.md` - valemite kaardistus Excelist koodi

## Monorepo töövoog

Projekt on üles ehitatud nii, et backend ja frontend käivituvad juurkaustast ühe käsuga:

- `npm run dev`

Eeldus:

1. `npm install`
2. `npm run install:all`

## Hiljutised muudatused

- Juurtaseme `npm run dev` kasutab nüüd `scripts/dev.mjs` runnerit.
- Juurtaseme `install:all`, `build` ja `test` kasutavad `scripts/run-workspaces.mjs` runnerit.
- Standardmõõtude kataloog on viidud kooskõlla `Tootmisreeglid.xlsx` standardridadega.
- Arvutustulemus sisaldab nüüd tootetüüpi, klaasi mõõte ja detailikomponentide loetelu.
- Detailikomponentide väljund on struktureeritud gruppidesse `lengi`, `raam` ja `klaasiliist`.
- Dokumentatsiooni järgmine loogiline samm on lisada eraldi `BUSINESS_RULES.md` ja `CALCULATOR_LOGIC.md`, mis kirjeldavad valemite mappingut rea kaupa.

## Kiirviited

- Juurprojekti juhend: `../README.md`
- Backend juhend: `../backend/README.md`
- Frontend juhend: `../frontend/README.md`
