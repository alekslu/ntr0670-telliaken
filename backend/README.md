# Backend

Node.js + TypeScript API akna tellimise rakendusele.

## Tehnoloogiad

- Node.js
- Express
- TypeScript
- Zod (sisendivalideerimine)
- PDFKit (PDF genereerimine)
- Vitest (testid)

## Kaustad

- `src/app.ts` - Express rakenduse konfiguratsioon
- `src/index.ts` - serveri käivitamine
- `src/api/routes/` - API route'id
- `src/api/controllers/` - request/response käsitlemine
- `src/services/` - äriloogika ja PDF
- `src/config/size-options.ts` - standardmõõdud ja piirid
- `tests/` - testid

## API endpointid

- `GET /api/health`
  - tervisekontroll
- `GET /api/order/standard-sizes`
  - tagastab workbookist peegeldatud standardmõõdud koos tootetüübi, akna tüübi, käe ja tellimuskogusega
- `POST /api/order/calculate`
  - arvutab väljundväljad, sh raami mõõdud, klaasi mõõdud ja detailikomponendid
- `POST /api/order/pdf`
  - genereerib PDF tellimuse kokkuvõtte

## Muudetud funktsionaalsused

- Standardmõõdud on uuendatud vastama `Tootmisreeglid.xlsx` standardridadele.
- Standardvaliku korral kasutatakse tabelist pärit tootetüüpi automaatselt.
- Arvutusmootor kasutab tabeli valemeid üksikakna (`A`) ja topeltakna (`TA`) detailide jaoks.
- Vastus sisaldab `detailComponents` massiivi, kus iga kirje annab detailigrupi, koodi, valemi, pikkuse millimeetrites ja koguse.
- PDF sisaldab lisaks põhimõõtudele ka tootetüübi ning detailide loetelu.

## Käivitamine

1. `npm install`
2. `npm run dev`

## Käivitamine koos frontendiga (soovituslik)

Kogu rakenduse käivitamiseks kasuta juurkausta skripti:

1. `cd ..`
2. `npm install`
3. `npm run install:all`
4. `npm run dev`

## Build

- `npm run build`
- `npm run start`

## Testid

- `npm run test`

## Sisendi näide

```json
{
  "measurementMode": "standard",
  "standardSizeId": "A-40STAND60x63-800x1050-V"
}
```

## Erimõõdu näide

```json
{
  "windowType": "TA",
  "hingeSide": "V",
  "measurementMode": "custom",
  "customWidthMm": 1600,
  "customHeightMm": 1400
}
```
