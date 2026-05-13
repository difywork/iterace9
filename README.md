# VŠ efektivně homepage

Flat verze bez složky `src`, aby šla snadno nahrát přes webové rozhraní GitHubu.

Nahrajte do kořene repozitáře všechny soubory z této složky.

Vercel nastavení:

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`


## Iterace 2

Upravena sekce nabídky podle nové grafické reference: dominantní tmavý blok vlevo, dvě karty ve sloupci a samostatná karta se statistikou vpravo.


## Iterace 3

Upravena nabídka: kratší nadpis, čtyři tematické karty, nové ikony a jemný modro-fialový gradient v levém bloku.


## Iterace 4

Upravena blogová sekce: odstraněna svislá hrana v pozadí a přidán spojitý microsoftovský gradient s jemnými diagonálními tvary.


## Balíčky v1

Přidána samostatná stránka `/balicky` s hero blokem a přepínací sekcí balíčků ve stylu Microsoft/Azure. Přidán `vercel.json`, aby šla stránka otevřít přímo přes `/balicky`.


## Build fix

Opravena chyba `Unterminated string literal` v `App.jsx` u textu `Vše v jednom`.


## O autorovi v1

Přidána stránka `/o-autorovi` ve stylu Microsoft, navigační položky `O autorovi` a `Kontakt`, transparentní autorova fotografie a routing i pro `/bio`.


## Vercel install fix

Přidán `package-lock.json`, `.npmrc` a explicitní `installCommand` v `vercel.json`, aby Vercel používal stabilnější `npm ci` místo běžného `npm install`.


## Hard npm/Vercel fix

Přidán pin Node 20, npm 10.8.2, `package-lock.json`, `.npmrc`, `.nvmrc`, `.node-version` a explicitní `installCommand` v `vercel.json`.
