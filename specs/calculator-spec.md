# Calculator Spec

## Scope

MVP kasutab faili Tootmisreeglid.xlsx esimest lehte. Standardmoodud parsitakse otse Excelist, erimoodu valemid on kodeeritud teenusesse, et hoida MVP lihtsana ja testitavana.

## Input model

Kliendi sisend:
- windowType: A voi TA
- hingeSide: P voi V
- measurementMode: standard voi custom
- standardSizeId voi customWidthMm + customHeightMm

## Standard size mapping

Parser asub backend failis src/config/size-options.ts.

Exceli loogika:
- iga standardtoode koosneb kahest reast
- esimene rida sisaldab pusiandmeid ja tootetahist
- teine rida sisaldab detailide valemeid ning koguseid
- parser alustab andmeid kolmandast reast

### Column mapping

Pusiandmete rida:
- A -> windowType
- B -> productType
- C -> widthMm
- D -> heightMm
- E -> typeOrderQuantity
- F -> hingeSide

Valemirea detailid:
- P/Q -> lengi UH: lengthExpression / countToken
- R/S -> lengi AH: lengthExpression / countToken
- T/U -> lengi V: lengthExpression / countToken
- V/W -> raami UH: lengthExpression / countToken
- X/Y -> raami AH: lengthExpression / countToken
- Z/AA -> raami V: lengthExpression / countToken
- AB/AC -> klaasiliist HOR: lengthExpression / countToken
- AD/AE -> klaasiliist VERT: lengthExpression / countToken

## Rule IDs

### R-STD-001 Standardmoodu valik
Kui measurementMode on standard, peab standardSizeId viitama Excelist parsitud kataloogikirjele.

### R-STD-002 Standardmoodu tulemus
Standardmoodu puhul tagastatakse widthMm, heightMm, productType, windowType, hingeSide ja details otse valitud kataloogikirjelt.

### R-CUSTOM-001 Erimoodu sisend
Kui measurementMode on custom, peavad customWidthMm ja customHeightMm olema taisarvud vahemikus 500 kuni 2400 mm.

### R-CUSTOM-002 Raami offset A
Kui windowType on A, siis:
- frameWidthMm = widthMm - 80
- frameHeightMm = heightMm - 60

### R-CUSTOM-003 Raami offset TA
Kui windowType on TA, siis:
- frameWidthMm = widthMm - 130
- frameHeightMm = heightMm - 70

### R-CUSTOM-004 Aknaraamide arv
- A -> sashCount = 1
- TA -> sashCount = 2

### R-CUSTOM-005 Erimoodu detailid A
Kui windowType on A, genereeritakse detailid:
- lengi UH -> L
- lengi AH -> L-100
- lengi V -> K-50, tkx2
- raami UH -> L-86
- raami AH -> L-86
- raami V -> K-96-96, tkx2
- klaasiliist HOR -> L-86-100+4, tkx2
- klaasiliist VERT -> K-96-100+4, tkx2

### R-CUSTOM-006 Erimoodu detailid TA
Kui windowType on TA, genereeritakse detailid:
- lengi UH -> L
- lengi AH -> L-100
- lengi V -> K-50, tkx2
- raami UH -> (L-80)/2, tkx2
- raami AH -> (L-80)/2, tkx2
- raami V -> K-96-96, tkx4
- klaasiliist HOR -> ((L-80)/2)-100+4, tkx4
- klaasiliist VERT -> K-96-100+4, tkx4

## Error rules

### E-001 Missing standardSizeId
measurementMode=standard ilma standardSizeId vaartuseta tagastab valideerimisvea.

### E-002 Missing custom dimensions
measurementMode=custom ilma customWidthMm voi customHeightMm vaartuseta tagastab valideerimisvea.

### E-003 Unknown standard size
Tundmatu standardSizeId tagastab veateate "Valitud standardmoot ei eksisteeri".

### E-004 Custom size out of range
Vahemikust valjas erimoot tagastab veateate "Erimoot on lubatud vahemikust valjas".