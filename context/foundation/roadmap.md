---
project: Dziennik biegów
version: 1
status: draft
created: 2026-12-11
updated: 2026-12-11
prd_version: 1
---

# Roadmap: Dziennik biegów

> Derived from `context/foundation/prd.md` (v1). Items in dependency order; the table is the index.

## At a glance

| ID   | Change ID                          | Outcome (user can …)                                                                                      | Prerequisites | PRD refs                                              | Status |
| ---- | ---------------------------------- | --------------------------------------------------------------------------------------------------------- | ------------- | ----------------------------------------------------- | ------ |
| S-01 | wpis-biegu-z-tempem-i-suma-tygodnia | user can wpisać bieg (datę, dystans, czas) i zobaczyć go na liście z tempem oraz sumę kilometrów tygodnia | —             | US-01, US-02, FR-001, FR-002, FR-003, FR-004, FR-005 | ready  |

## Foundations

Brak. Szkielet (strona z zaakceptowanego prototypu w `public/index.html`, testy Playwright w dwóch rozdzielczościach, polecenie `npm run verify`) już istnieje, a aplikacja nie ma serwera, bazy, kont ani usług zewnętrznych, więc nic nie wymaga osobnego fundamentu. Wdrożenie i wybór hostingu nie są pozycjami roadmapy: robi je pierwsze „Wdrażamy”, nad działającą aplikacją.

## Slices

### S-01: Wpis biegu, tempo i suma tygodnia

- **Outcome:** user can wpisać bieg (datę, dystans z przecinkiem i czas jako m:ss albo g:mm:ss) na jedynym ekranie, zobaczyć go na liście z tempem min/km (najnowsze na górze), zobaczyć sumę kilometrów tygodnia (pn–nd) i liczbę biegów, dostać jasny komunikat przy błędnych albo brakujących polach, a po zamknięciu i otwarciu aplikacji na tym samym telefonie znów widzieć zapisane biegi. Ekran jest taki jak w zaakceptowanym prototypie (`context/foundation/prototyp/prototyp.html`, jeden ekran bez osobnych stanów; lista zaczyna się pusta, bez zmyślonych biegów). Oba kroki scenariusza z PRD przechodzą w Chromium w dwóch rozdzielczościach (1280×800 i 390×844, bez przewijania w poziomie): bieg 5,2 km w 28:36 pokazuje tempo 5:30 min/km, a biegi 5,2 km, 8 km i 10,3 km z jednego tygodnia dają sumę 23,5 km.
- **Change ID:** wpis-biegu-z-tempem-i-suma-tygodnia
- **Potrzebuje:** nic
- **PRD refs:** US-01, US-02, FR-001, FR-002, FR-003, FR-004, FR-005
- **Prerequisites:** —
- **Parallel with:** —
- **Blockers:** —
- **Unknowns:** —
- **Risk:** Jedyny kawałek pierwszej wersji z opisu „Co zbuduję” (opis nie ma części „Pierwsza wersja i następne kawałki”), a szkielet z prototypu i testami już stoi, więc brak bloków; kończy go koniec PRD, a po nim idzie pierwsze „Wdrażamy”. Największe ryzyko to dokładność sumy tygodnia (dystans w metrach, czas w sekundach, bez błędu zaokrąglenia) i zapis biegów w pamięci przeglądarki telefonu.
- **Status:** ready

## Done

(Empty on first generation; `/archive` appends entries. Format:)

- **<Slice ID>: <Outcome>** — Archived <YYYY-MM-DD> → `context/archive/<YYYY-MM-DD-change-id>/`. Lesson: <pointer to lessons.md, or `—`>.
