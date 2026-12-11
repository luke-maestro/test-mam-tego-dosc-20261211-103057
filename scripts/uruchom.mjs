// Polecenie `npm start`: sprawdza wymagania komputera i otwiera stronę tak, jak używa jej właściciel:
// w przeglądarce, wprost z pliku. Aplikacja nie ma serwera, bazy ani usług pomocniczych.
import { existsSync } from "node:fs";
import { spawn } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const wymagana = 22;
const obecna = Number(process.versions.node.split(".")[0]);
if (obecna < wymagana) {
  console.error(`Potrzebny jest Node.js ${wymagana} albo nowszy, a jest ${process.versions.node}.`);
  console.error("Zainstaluj go poleceniem: mise install");
  process.exit(1);
}

const plik = fileURLToPath(new URL("../public/index.html", import.meta.url));
if (!existsSync(plik)) {
  console.error(`Brak pliku ${plik}. Przywróć go poleceniem: git checkout -- public/index.html`);
  process.exit(1);
}
const adres = pathToFileURL(plik).href;

const bezEkranu = process.platform === "linux" && !process.env.DISPLAY && !process.env.WAYLAND_DISPLAY;
const otwieracz =
  process.platform === "darwin" ? ["open", [adres]]
  : process.platform === "win32" ? ["cmd", ["/c", "start", "", adres]]
  : ["xdg-open", [adres]];

function wypiszAdres() {
  console.log(`Dziennik biegów: otwórz w przeglądarce ${adres}`);
}

if (bezEkranu || process.env.DZIENNIK_BEZ_PRZEGLADARKI) {
  wypiszAdres();
} else {
  const dziecko = spawn(otwieracz[0], otwieracz[1], { stdio: "ignore", detached: true });
  dziecko.on("error", wypiszAdres);
  dziecko.on("spawn", () => {
    console.log(`Dziennik biegów otwarty w przeglądarce: ${adres}`);
    dziecko.unref();
  });
}
