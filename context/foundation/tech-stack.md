---
starter_id: prototyp
project_name: dziennik-biegow
hints:
  language_family: js
  team_size: solo
  deployment_target: cloudflare-pages
  ci_provider: github-actions
  ci_default_flow: auto-deploy-on-merge
  bootstrapper_confidence: best-effort
  path_taken: standard
  quality_override: false
  self_check_answers: null
  has_auth: false
  has_payments: false
  has_realtime: false
  has_ai: false
  has_background_jobs: false
---

## Why this stack

Dziennik biegów to jeden ekran dla jednej biegaczki, bez kont, bez serwera i bez kosztów, a biegi mają zostać w przeglądarce jej telefonu (PRD: „Bez kont i bez logowania”, „Aplikacja nic nie kosztuje pieniędzy”). Tempo i suma tygodnia to dzielenie i dodawanie, więc wystarcza zwykła strona HTML, CSS i JavaScript bez budowania i bez nasłuchu na porcie: zostaję przy technologii zaakceptowanego prototypu i ta sama strona staje się aplikacją, z biegami zapisywanymi w pamięci przeglądarki zamiast w tablicy, która znika po odświeżeniu. Wygląd (ciemne tło, duże liczby, pomarańczowy akcent) buduje zwykły CSS ze zmiennymi barw z prototypu, więc osobna biblioteka ekranów nie jest potrzebna i nie ma co zmieniać w motywie, który właściciel już zaakceptował. Dystans liczę w metrach, a czas w sekundach, dzięki czemu suma tygodnia (5,2 + 8 + 10,3 = 23,5 km) jest dokładna. Aplikacja nie potrzebuje usług zewnętrznych, kont ani kluczy. Gotowy kod to statyczne pliki, które mieszczą się w darmowym hostingu z podglądem gałęzi; tryb lokalny działa bez żadnych kont.

## Testy przeglądarkowe

Narzędzie: Playwright 1.65.0 (wersja przeglądarki laboratorium), klient w JavaScripcie (język projektu), pakiet `@playwright/test` w projekcie dokładnie w wersji 1.65.0. Uruchamiany wprost, bez `docker run`, w kontenerze projektu z obrazu `factory-projekt:v1.65.0-1`, zbudowanego z obrazu `mcr.microsoft.com/playwright:v1.65.0-noble@sha256:6e3fb709361521eb27161606e6da6d2674e5e89fa16516cb37d6fdd91372273d` (Chromium tej wersji, node z npm, python3 i pip), bez roota.

Przeglądarka: Chromium, w dwóch rozdzielczościach: komputera 1280×800 i telefonu 390×844. Aplikacja ma 2 kroki scenariusza (nie jest duża), więc oba kroki idą w obu rozdzielczościach; w każdej test sprawdza, że nie ma przewijania w poziomie, a elementy kroku (pola formularza, przycisk „Zapisz bieg”, wpisy listy, suma tygodnia) są widoczne i klikalne.

Strona do testów jest serwowana lokalnie małym serwerem plików statycznych na porcie 4173 tylko na czas testów; sama aplikacja nie nasłuchuje na żadnym porcie. Testy logiki (tempo, suma tygodnia, parsowanie czasu) biegną w Node.js 22.
