// Polecenie `npm run test:uslugi`: testy, które wymagają usług lokalnych (np. bazy).
// Aplikacja nie ma dziś żadnej usługi, więc folder testy-uslug/ jest pusty; kawałki roadmapy dopisują tu testy
// (pliki *.test.mjs, uruchamiane przez node:test) razem z obrazem usługi w sekcji "Usługi testów" w CLAUDE.md.
import { readdirSync } from "node:fs";
import { spawnSync } from "node:child_process";

const folder = new URL("../testy-uslug/", import.meta.url);
const pliki = readdirSync(folder).filter((nazwa) => nazwa.endsWith(".test.mjs"));

if (pliki.length === 0) {
  console.log("Brak testów z usługami lokalnymi: aplikacja nie ma bazy ani serwera.");
  process.exit(0);
}
const wynik = spawnSync(process.execPath, ["--test", ...pliki.map((p) => `testy-uslug/${p}`)], { stdio: "inherit" });
process.exit(wynik.status ?? 1);
