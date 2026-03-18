# Business Rules

## Sisendid

Tellimuse arvutus kasutab nelja sisendit:
- akna tuup: A voi TA
- hinge pool: P voi V
- mootude reziim: standard voi custom
- moot: kas standardkataloogist valitud kirje voi kasutaja sisestatud laius ja korgus

## Luhendid

- A = aken
- TA = topeltaken
- P = link paremal
- V = link vasakul
- UH = ulemine horisontaal
- AH = alumine horisontaal
- V detaili kontekstis = vertikaal

## Standardmootude reegel

Kui klient valib standardmoodu, kasutatakse Exceli tabelist parsitud kirjet tervikuna. See kirje maarab:
- tootetahise
- laiuse
- korguse
- vaikimisi akna tuubi
- vaikimisi hinge poole
- detailide valemid ja kogused

## Erimootude reegel

Kui klient sisestab erimoodu, peavad laius ja korgus jaama vahemikku 500 kuni 2400 mm.

Raami mootude reegel:
- A: raami laius = laius - 80, raami korgus = korgus - 60
- TA: raami laius = laius - 130, raami korgus = korgus - 70

Raamide arv:
- A -> 1
- TA -> 2

## Detailide valemid erimootudele

### Lengi detailid
- UH = L
- AH = L-100
- V = K-50, kogus tkx2

### Raami detailid
- A puhul UH = L-86, AH = L-86, V = K-96-96 kogus tkx2
- TA puhul UH = (L-80)/2, AH = (L-80)/2, V = K-96-96 kogus tkx4

### Klaasiliistud
- A puhul HOR = L-86-100+4 kogus tkx2
- TA puhul HOR = ((L-80)/2)-100+4 kogus tkx4
- molemal juhul VERT = K-96-100+4

## Valjund

Rakendus tagastab:
- akna tuubi
- hinge poole
- tootetahise voi null erimoodu puhul
- laiuse ja korguse
- raami laiuse ja korguse
- raamide arvu
- detailide nimekirja
- reegli versiooni

## Veareeglid

- standardmood ilma standardSizeId vaartuseta on vigane
- erimoot ilma laiuse voi korguseta on vigane
- tundmatu standardmoot lükatakse tagasi
- vahemikust valjas erimoot lükatakse tagasi