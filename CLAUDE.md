Dopóki context/foundation/start.md nie ma sekcji „## Lista końcowa”, przy prośbie o budowę albo zmianę sesja czyta /tmp/przebieg-rozmowy-mx74aqg_/grupa-1/kopia/docs/start-projektu.md i działa według niego.
Gdy człowiek w rozmowie mówi „zrób zmianę”, „zrób <ID kawałka>”, „zrób kolejny kawałek”, „kontynuuj <change-id>” albo „co się dzieje?”, albo gdy kończy się wywołanie autopilota uruchomione w tle, sesja czyta /tmp/przebieg-rozmowy-mx74aqg_/grupa-1/kopia/docs/sesja-glowna.md i działa według niego. Krok claude -p autopilota (ma w środowisku zmienną AUTOPILOT_KROK) tego nie robi i nie uruchamia autopilota.

## Wygląd

brak

## Uruchomienie lokalne

`npm start`

Sprawdza, czy jest Node.js 22 (z `mise.toml`), i otwiera `public/index.html` w przeglądarce, tak jak używa jej właścicielka. Bez serwera, bez bazy i bez kont. Na komputerze bez ekranu wypisuje tylko adres pliku. Aplikacja nie ma zasobów lokalnych (bazy, kontenera, wolumenu), więc nie ma czego nazywać z folderu roboczego.

## Testy w CI

`npm run test:uslugi`

To polecenie uruchamia testy, które wymagają usług lokalnych (pliki `*.test.mjs` w `testy-uslug/`). Dziś folder jest pusty i polecenie kończy się kodem 0; testy z usługami dopisują kawałki roadmapy. Testy strony w przeglądarce (Playwright, Chromium w dwóch rozdzielczościach) biegną w poleceniu z sekcji Verify.

## Usługi testów

Brak usług lokalnych: aplikacja nie ma bazy ani serwera. Kawałek, który doda taką usługę, dopisuje tu linię - <nazwa>: `<obraz z tagiem>` · <ZMIENNA>=<wartość>.

## Verify

Run `npm run verify` before every commit that changes a file outside `context/`; a commit of only files in `context/` runs no check. When the command installs the dependencies and the commit does not change the lock file of the dependencies, run only its part without the install. It runs lint, typecheck, tests and a secret scan of the git history and exits non-zero if anything fails.

Last passing run (2026-12-11):

```
public/index.html: składnia skryptów i nagłówek strony w porządku (skryptów: 1)
INF no leaks found
```
