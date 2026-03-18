# Architecture

## Eesmark

Rakendus on monorepo, kus frontend ja backend on teadlikult lahutatud. MVP eesmargiks on hoida arvutusloogika puhta teenusena, et hilisemad muudatused Exceli reeglites ei nouaks HTTP kihi umberkirjutamist.

## Struktuur

- frontend: React + Vite + TypeScript
- backend: Express + TypeScript
- specs: OpenAPI, JSON Schema ja kalkulatsioonispec
- docs: arhitektuuri- ja arireeglite kirjeldus

## Kihtide vastutus

### Frontend
- kogub sisendid
- kuvab arvutatud tellimuse kokkuvotte
- kaivitab PDF allalaadimise
- ei sisalda ariloogikat peale elementaarse vormi state'i

### Backend API
- valideerib sisendi Zod skeemiga
- kutsub kalkulatsiooniteenust
- tagastab JSON voi PDF vastuse
- hoiab uhtset veavastuse kuju

### Domain/service layer
- resolveDimensions otsustab, kas kasutada standardmoodu kataloogi voi erimoodu valemeid
- calculateOrder on puhas funktsioon, mida saab testida ilma HTTP-ta
- renderOrderPdf teisendab arvutuse tulemuse allalaaditavaks dokumendiks

## Andmeallikas

Exceli fail Tootmisreeglid.xlsx on standardmootude allikas. Parser loeb esimese sheeti ja moodustab standardmootude kataloogi runtime'is.

MVP kompromiss:
- standardmoodud tulevad Excelist
- erimoodu valemid on koodis fikseeritud

See lahendus on piisavalt lihtne MVP jaoks, kuid hoiab tee avatuna, et hiljem koondada ka erimoodu valemid konfigureeritavasse reeglimootorisse.

## Soovitatud edasine suund

1. Genereerida TypeScript mudelid OpenAPI spetsifikatsioonist, et eemaldada frontend/backendi dubleeritud tybid.
2. Lisada API lepingutestid OpenAPI vastu.
3. Tosta Exceli parser eraldi adapteriks, kui lisandub rohkem sheete voi versioone.
4. Viia PDF mall eraldi templating kihti, kui tekib vajadus tootmiskolbliku vormi jarele.