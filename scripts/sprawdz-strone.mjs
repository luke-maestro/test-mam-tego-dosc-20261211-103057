// Polecenie `npm run lint`: sprawdza stronę bez dodatkowych narzędzi.
// Skrypt w stronie musi się parsować, a strona musi mieć język, kodowanie i viewport (telefon).
import { readFileSync } from "node:fs";
import { Script } from "node:vm";

const plik = new URL("../public/index.html", import.meta.url);
const html = readFileSync(plik, "utf8");
const bledy = [];

if (!/<html[^>]*\slang="[a-z-]+"/i.test(html)) bledy.push("brak atrybutu lang w <html>");
if (!/<meta\s+charset="utf-8"/i.test(html)) bledy.push("brak <meta charset=\"utf-8\">");
if (!/<meta\s+name="viewport"/i.test(html)) bledy.push("brak <meta name=\"viewport\">");

const skrypty = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
if (skrypty.length === 0) bledy.push("strona nie ma skryptu");
skrypty.forEach((kod, numer) => {
  try {
    new Script(kod, { filename: `public/index.html (skrypt ${numer + 1})` });
  } catch (blad) {
    bledy.push(`skrypt ${numer + 1} ma błąd składni: ${blad.message}`);
  }
});

if (bledy.length > 0) {
  console.error(bledy.map((b) => `BŁĄD: ${b}`).join("\n"));
  process.exit(1);
}
console.log(`public/index.html: składnia skryptów i nagłówek strony w porządku (skryptów: ${skrypty.length})`);
