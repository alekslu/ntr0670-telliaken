# Implementation Plan

## MVP ulatus

Rakendus katab faili Tootmisreeglid.xlsx esimese sheeti, arvutab tellimuse valjundid ning loob PDF kokkuvotte. Lahendus on jaotatud frontend ja backend projektiks, et seda oleks lihtne edasi arendada.

## Tehtud

1. Monorepo struktuur frontend/backend/specs/docs kaustadega.
2. Backend API standardmootude, kalkulatsiooni ja PDF endpointidega.
3. Exceli parser standardmootude kataloogi loomiseks.
4. Frontendi vorm standardmoodu ja erimoodu sisestuseks.
5. Tulemuste paneel detailide tabeliga.
6. OpenAPI ja JSON schema failid lepingu fikseerimiseks.
7. Esmased teenusetestid kalkulatsioonimootorile.

## Jargmised sammud

1. Lisada controller/API testid supertestiga.
2. Genereerida jagatud tybid OpenAPI-st.
3. Asendada hardcodeeritud frontend API baasurl Vite keskkonnamuutujaga.
4. Lisada PDF sisu detailide tabeli ja sisendpayloadiga.
5. Lisada E2E test peamise kasutajatee jaoks.

## Riskid

1. Standardmootude parser eeldab konkreetset kahe rea mustrit Excelis.
2. Erimootude valemid on hetkel koodis, mitte Excelist loetud.
3. Frontend ja backend hoiavad veel dubleeritud type'e, kuigi need on nuud sisult sünkroonis.