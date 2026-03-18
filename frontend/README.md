# Frontend

React + Vite kasutajaliides akna tellimise MVP jaoks.

## Eesmärk

Frontend võimaldab:
- valida workbookist peegeldatud standardmõõt või sisestada erimõõt
- näha standardi juures tootetüüpi, akna tüüpi, kätt ja tüüptellimuse kogust
- saata sisend backendi arvutuseks
- kuvada arvutatud tulemused koos detailikomponentide tabeliga
- käivitada PDF allalaadimine

## Tehnoloogiad

- React
- TypeScript
- Vite

## Kaustad

- `src/types/` - andmetüübid
- `src/services/api.ts` - API päringud backendile
- `src/components/` - UI komponendid

## Käivitamine

1. `npm install`
2. `npm run dev`

Vaikimisi töötab frontend aadressil `http://localhost:5173`.

## Käivitamine koos backendiga (soovituslik)

Kogu rakenduse käivitamiseks kasuta juurkausta skripti:

1. `cd ..`
2. `npm install`
3. `npm run install:all`
4. `npm run dev`

## Backend ühendus

Praegune API baasurl on hardcode'itud failis `src/services/api.ts`:
- `http://localhost:4000/api`

Kui backend jookseb mujal, uuenda see väärtus või vii see keskkonnamuutujasse.

## Build

- `npm run build`
- `npm run preview`

## Märkus

Frontend eeldab, et backend jookseb aadressil `http://localhost:4000`.

## Muudetud funktsionaalsused

- Standardmõõdu valik kuvab nüüd tabelist pärit tootetüübi ja metaandmed.
- Standardrežiimis kasutatakse valitud standardi akna tüüpi ja kätt automaatselt.
- Tulemuspaneel kuvab lisaks raami mõõtudele ka klaasi mõõdud.
- Tulemuspaneelis on detailitabel, kus iga komponendi kohta näidatakse grupp, kood, valem, pikkus ja kogus.
