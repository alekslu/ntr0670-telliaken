# Akna tellimise veebirakendus

See repository sisaldab akna tellimise MVP rakendust, mis arvutab sisendparameetrite põhjal väljundmõõdud ning võimaldab genereerida PDF kokkuvõtte.

## Eesmärk

Rakendus loeb kasutaja sisendid, rakendab tootmisreegleid ja tagastab:
- arvutatud raami mõõdud
- arvutatud klaasi mõõdud
- akna tüübist tulenevad väljad (nt raamide arv)
- detailikomponendid koos valemi, pikkuse ja kogusega
- PDF tellimuse kokkuvõtte

## Projekti struktuur

- `task.md` - algne lähteülesanne
- `Tootmisreeglid.xlsx` - tootmisreeglite allikafail
- `backend/` - Node.js + TypeScript API
- `frontend/` - React + Vite kasutajaliides
- `specs/` - API ja andmemudelite spetsifikatsioonid (täiendamisel)
- `docs/` - tehniline ja äriline dokumentatsioon (täiendamisel)

## Toetatud mõõtude sisestus

- `standard` - kasutaja valib Exceli tabelist peegeldatud standardmõõdu koos tootetüübi, akna tüübi ja käega
- `custom` - kasutaja sisestab erimõõdu (laius/kõrgus)

## Märkmed lühendite kohta

- `TA` = topeltaken
- `A` = aken
- `P` = link paremal
- `V` = link vasakul
- `ÜH` = ülemine horisontaal
- `AH` = alumine horisontaal
- `V` (tükkides) = vertikaal

## Kiire start (üks käsk kogu rakendusele)

1. Liigu projekti juurkausta:
   - `cd t55stuse-app`
2. Paigalda kõik sõltuvused (backend + frontend):
   - `npm install`
   - `npm run install:all`
3. Käivita kogu stack ühe käsuga:
   - `npm run dev`

Vaikimisi jooksevad:
- frontend: `http://localhost:5173`
- backend: `http://localhost:4000`

## Monorepo skriptid (juurkaust)

- `npm run dev` - käivitab backendi ja frontendi läbi Node runneri (`scripts/dev.mjs`)
- `npm run build` - buildib backendi ja frontendi läbi workspace runneri
- `npm run test` - käivitab backend testid läbi workspace runneri
- `npm run install:all` - paigaldab sõltuvused mõlemas alamprojektis läbi workspace runneri

## Muudetud funktsionaalsused

- Standardmõõtude loend vastab hetkel `Tootmisreeglid.xlsx` tabelis olevatele standardridadele.
- Standardvaliku puhul tuleb vastuses kaasa tootetüüp (`toote tyyp`).
- Backend arvutab tabeli valemite järgi välja raami mõõdud, klaasi mõõdud ja detailikomponendid.
- Väljundis tagastatakse detailigrupid `lengi`, `raam` ja `klaasiliist` koos koodide `UH`, `AH`, `VERT`, `HOR` ja kogustega.
- Frontend kuvab standardvaliku metaandmed ning tulemuse vaates detailide tabeli.

## MVP staatus

Hetkel on implementeeritud:
- backend API endpointid arvutuseks, standardmõõtude küsimiseks ja PDF loomiseks
- frontendi vorm, tulemuse kuvamine ja PDF allalaadimise voog
- backendi esimene ühiktest arvutusteenusele
- workbookist peegeldatud standardmõõdud ja detailide valemid

Järgmised sammud:
- lukustada OpenAPI + JSON schema failid
- asendada praegune koodis peegeldatud standardkataloog automaatse Excel-importiga
- lisada rohkem teste
# ntr0670-telliaken
# ntr0670-telliaken
