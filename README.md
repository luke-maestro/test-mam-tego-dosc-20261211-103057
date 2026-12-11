# Dziennik biegów

Prosta aplikacja do zapisywania biegów: po biegu wpisujesz datę, dystans i czas, a aplikacja pokazuje tempo na kilometr i sumę kilometrów tygodnia. Bez kont i bez logowania. Jedna strona (HTML, CSS i JavaScript) w `public/index.html`, ciemne tło i duże liczby.

## Uruchomienie lokalne

`npm start`

Polecenie sprawdza, czy jest Node.js 22 (`mise install` instaluje go z `mise.toml`), i otwiera stronę w przeglądarce wprost z pliku. Nie uruchamia serwera ani bazy. Na komputerze bez ekranu wypisuje adres pliku do otwarcia.

## Sprawdzenie projektu

`npm run verify`

Instaluje zależności z `package-lock.json`, sprawdza stronę, uruchamia testy w przeglądarce Chromium (komputer 1280×800 i telefon 390×844) i skanuje historię gita w poszukiwaniu sekretów. Testy przeglądarkowe potrzebują Chromium z Playwright 1.65.0.

## Testy z usługami lokalnymi

`npm run test:uslugi`

Aplikacja nie ma dziś żadnej usługi, więc to polecenie nic nie uruchamia i kończy się kodem 0.
