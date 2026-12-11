---
project: Dziennik biegów
version: 1
status: draft
created: 2026-12-11
context_type: greenfield
product_type: web-app
target_scale: { users: small, qps: "< 1 zapis na dzień (cztery biegi w tygodniu)", data_volume: "kilkaset krótkich wpisów rocznie" }
---

# PRD: Dziennik biegów

Źródło: zaakceptowany opis „Co zbuduję” (`context/foundation/co-zbuduje.md`). Ekrany, ich stany i wygląd pierwszej wersji bierze z prototypu zaakceptowanego przez właściciela: `context/foundation/prototyp/prototyp.html` (prototyp.html sha256: e504c6b2dbf32a5a117a755f41e80a833a88896bfbbbf50551a264d140b1e763, zapis w `context/foundation/prototyp/akceptacja.md`).

## Vision & Problem Statement

Biegaczka zapisuje biegi w notatkach telefonu i co niedzielę sumuje tydzień na kalkulatorze: „często się mylę”. Notatka ma tylko dystans i czas, więc tempo trzeba liczyć ręcznie; biegi z notatek sumuje ręcznie, więc suma tygodnia wychodzi źle. Biega cztery razy w tygodniu.

Cel: po biegu wpisać tylko datę, dystans i czas, a aplikacja sama pokazuje tempo na kilometr i sumę kilometrów tygodnia. Dziś służą do tego notatki i kalkulator (tempo i sumę liczy ręcznie), a Strava chce zegarka i konta, a ona chce „tylko wpisać trzy liczby”.

## User & Persona

Jedna biegaczka na swoim telefonie, w jego przeglądarce. Sięga po aplikację zaraz po biegu, żeby wpisać bieg, i w niedzielę, żeby zobaczyć sumę tygodnia. Biega sama.

## Success Criteria

### Primary

- Bieg 5,2 km w 28:36 pokazuje się na liście z tempem 5:30 min/km.
- Trzy biegi z jednego tygodnia (5,2 km, 8 km i 10,3 km) dają sumę tygodnia 23,5 km; aplikacja nie myli sumy.

### Secondary

- Wpisanie biegu wymaga tylko trzech liczb: daty, dystansu i czasu.
- Biegaczka przestaje liczyć tempo i sumę tygodnia ręcznie.

### Guardrails

- Bez kont i bez logowania.
- Biegi są tylko biegaczki, zostają w przeglądarce jej telefonu; nikt inny ich nie ogląda.
- Aplikacja nic nie kosztuje pieniędzy.
- Wygląd jak w zaakceptowanym prototypie: ciemne tło i duże liczby.

### Scenariusz pierwszej wersji

Kroki części „Przykład” opisu, w tej kolejności. Factory sprawdza każdy przed scaleniem kawałka; odpowiedź na każdy to tak albo nie. Żaden krok nie zależy od usługi z zewnątrz ani od danych niewidocznych w aplikacji.

1. Biegaczka po biegu wpisuje datę, dystans 5,2 km i czas 28:36 i widzi bieg na liście z tempem 5:30 min/km.
   - Sprawdzenie: test w przeglądarce w Chromium w dwóch rozdzielczościach, komputera 1280×800 i telefonu 390×844, wpisuje bieg 5,2 km w 28:36 i widzi na liście tempo 5:30 min/km; w obu rozdzielczościach nie ma przewijania w poziomie, a pola formularza, przycisk zapisu i wpis na liście są widoczne i klikalne.
2. W niedzielę biegaczka widzi sumę kilometrów tego tygodnia.
   - Sprawdzenie: test w przeglądarce w Chromium w dwóch rozdzielczościach, komputera 1280×800 i telefonu 390×844, wpisuje trzy biegi z jednego tygodnia (5,2 km, 8 km i 10,3 km) i widzi sumę tygodnia 23,5 km; w obu rozdzielczościach nie ma przewijania w poziomie, a suma tygodnia i wpisy na liście są widoczne.

## User Stories

### US-01: Biegaczka wpisuje bieg i widzi tempo

- **Given** biegaczka po biegu, z otwartą aplikacją na telefonie
- **When** wpisuje datę, dystans 5,2 km i czas 28:36
- **Then** widzi bieg na liście z tempem 5:30 min/km

### US-02: Biegaczka widzi sumę tygodnia

- **Given** trzy biegi z jednego tygodnia (5,2 km, 8 km i 10,3 km)
- **When** w niedzielę patrzy na aplikację
- **Then** widzi sumę kilometrów tego tygodnia: 23,5 km

## Functional Requirements

- FR-001: Biegaczka może wpisać bieg: datę, dystans w km (z przecinkiem, np. 5,2) i czas (m:ss albo g:mm:ss). Priority: must-have
- FR-002: Aplikacja pokazuje każdy bieg na liście z datą, dystansem, czasem i tempem w min/km; najnowsze biegi są na górze. Priority: must-have
- FR-003: Aplikacja pokazuje sumę kilometrów tygodnia (poniedziałek–niedziela) i liczbę biegów tego tygodnia; pokazywany jest tydzień daty wpisanej w formularzu. Priority: must-have
- FR-004: Gdy brakuje daty, dystansu albo czasu, albo są nieprawidłowe, aplikacja nie zapisuje biegu i mówi, co wpisać (np. „Wpisz dystans w km, np. 5,2.”, „Wpisz czas jako m:ss, np. 28:36.”). Priority: must-have
- FR-005: Zapisane biegi są na liście także po zamknięciu i ponownym otwarciu aplikacji na tym samym telefonie. Priority: must-have

### Ekrany pierwszej wersji (z zaakceptowanego prototypu)

Jeden ekran, ciemne tło, duże liczby, jednokolumnowy układ czytelny na telefonie i na komputerze:

- nagłówek „Dziennik biegów”;
- karta „Ten tydzień (pn–nd)” z dużą sumą kilometrów i liczbą biegów;
- formularz „Nowy bieg”: Data, Dystans (km), Czas (m:ss albo g:mm:ss), komunikat błędu i przycisk „Zapisz bieg”; po zapisie pola dystansu i czasu są puste;
- lista „Biegi”: wpis z datą, dystansem, czasem i dużym tempem „min/km”;
- bez uwagi „Prototyp: dane są zmyślone…” i bez zmyślonych biegów: lista zaczyna się pusta.

## Non-Functional Requirements

- Bez kont i bez logowania; nic nie wymaga zegarka.
- Żaden bieg nie opuszcza telefonu biegaczki; nikt inny ich nie ogląda.
- Aplikacja nic nie kosztuje pieniędzy.
- Układ działa bez przewijania w poziomie na telefonie (390×844) i na komputerze (1280×800).
- Suma tygodnia jest dokładna: suma dystansów biegów tygodnia, bez błędu zaokrąglenia.
- Znane ograniczenie pierwszej wersji: biegi zapisują się w przeglądarce telefonu, więc po wyczyszczeniu danych przeglądarki albo na innym telefonie ich nie ma.

## Business Logic

Tempo biegu to czas podzielony przez dystans (min/km), a suma tygodnia to suma dystansów wszystkich biegów od poniedziałku do niedzieli.

Dane wejściowe: data, dystans w km i czas, jak wpisuje je biegaczka. Wynik: tempo każdego biegu zaokrąglone do sekundy (28:36 na 5,2 km to 5:30 min/km) i suma kilometrów tygodnia (5,2 + 8 + 10,3 to 23,5 km). Biegaczka widzi oba na jedynym ekranie aplikacji, zaraz po zapisie biegu.

## Access Control

Single user; no auth; data lives on-device only.

## Non-Goals

- Konta i logowanie: „Bez kont i bez logowania.” — poza pierwszą wersją z woli człowieka.
- Zegarek i konto jak w Stravie: biegaczka chce „tylko wpisać trzy liczby”.
- Przenoszenie dotychczasowych biegów z notatek telefonu: zostają w notatkach, nowe biegi biegaczka wpisuje od pierwszego dnia.

## Open Questions

None.
