---
project: dziennik-biegow
researched_at: 2026-12-11
recommended_platform: Cloudflare Workers (statyczne pliki, Workers Static Assets), wdrażane z GitHub Actions
---

## Recommendation

**Run on Cloudflare Workers ze statycznymi plikami (Workers Static Assets).**

Aplikacja to kilka plików HTML, CSS i JavaScript bez serwera i bez bazy (tech-stack.md), a biegaczka otwiera ją na telefonie z internetu, więc potrzebuje zwykłego publicznego adresu, a nie sieci prywatnej. Cloudflare daje darmowe, nieograniczone żądania o pliki statyczne, podgląd każdej wersji pod własnym adresem i ochronę podglądu logowaniem. Cloudflare w swojej dokumentacji kieruje nowe strony statyczne do Workers, a nie do starszego Pages, więc wybieram Workers (tech-stack.md wskazywał „cloudflare-pages” jako podpowiedź; ta decyzja ją zastępuje, bo Pages nie jest już zalecany dla nowych stron).

Pozostałe miejsca odpadają przy kryteriach: Netlify na darmowym planie nie ma hasła na podgląd, a po wyczerpaniu miesięcznych kredytów wstrzymuje wszystkie wdrożenia i stronę; Vercel Hobby chroni podgląd, ale wstrzymuje projekt po przekroczeniu darmowego limitu; GitHub Pages w dokumentacji nie ma osobnego adresu podglądu gałęzi, a na darmowym koncie działa tylko z publicznym repo. Serwer Factory (prywatny adres Tailscale) nie jest publicznym adresem, więc telefon biegaczki spoza sieci go nie otworzy, i nie jest wyborem.

**Cost:** 0 zł miesięcznie. Darmowy plan Workers: żądania o pliki statyczne bez opłat i bez limitu, do 20 000 plików na wersję (aplikacja ma kilka), do 100 podglądów na aplikację. Potrzebne konto: Cloudflare (darmowe, tylko do wdrożenia, nie do szkieletu) i istniejące konto GitHub. Własna domena nie jest potrzebna: adres `*.workers.dev` jest darmowy. Wersja pierwsza nie wymaga żadnego płatnego planu.

## Hosting criteria

- **Podgląd gałęzi i kto go otworzy**: tak. Każda wersja wysłana poleceniem `wrangler versions upload` dostaje własny adres wersji, a `wrangler preview` (wymaga Wranglera 4.135.0 lub nowszego) tworzy albo aktualizuje podgląd bieżącej gałęzi; adresy są domyślnie publiczne, więc otworzy je każdy, kto zna adres, a po włączeniu Cloudflare Access tylko zalogowani. Darmowy plan: do 100 podglądów na aplikację. Status: dokumentacja z 2026-11-30, sprawdzone 2026-12-11. · source: https://developers.cloudflare.com/workers/previews/ i https://developers.cloudflare.com/workers/versions-and-deployments/version-urls/
- **Ochrona podglądu i produkcji**: częściowo sprawdzone. Cloudflare Access może wymagać logowania na wszystkich podglądach, na podglądach jednej aplikacji albo na adresie `workers.dev` produkcji. Nie udało się ustalić z dokumentacji, ilu użytkowników obejmuje darmowy plan Zero Trust ani czy jego założenie wymaga karty; to sprawdza się przy zakładaniu konta (wpis w „Sprawy odłożone”). Produkcja pozostaje publiczna z założenia: biegaczka otwiera ją na telefonie bez logowania („Bez kont i bez logowania”), a biegi nie opuszczają jej telefonu. · source: https://developers.cloudflare.com/workers/previews/ i https://developers.cloudflare.com/workers/configuration/routing/workers-dev/
- **Wersja produkcyjna zbudowana bez włączenia**: tak. `wrangler versions upload` wysyła nową wersję i zwraca jej adres bez zmiany ruchu na produkcji, a `wrangler versions deploy` włącza ją osobnym poleceniem; `wrangler deploy` robi oba kroki naraz. Do sprawdzenia przy pierwszym wdrożeniu: pierwsza publikacja aplikacji idzie poleceniem `wrangler deploy` (aplikacja musi najpierw istnieć), dopiero potem działa wysyłanie wersji bez włączenia. · source: https://developers.cloudflare.com/workers/configuration/versions-and-deployments/ i https://developers.cloudflare.com/workers/wrangler/commands/workers/
- **Osobna baza podglądu**: nie dotyczy. Aplikacja nie ma bazy ani danych po stronie serwera; biegi są w pamięci przeglądarki telefonu, więc podgląd i produkcja nie mogą się nawzajem zepsuć ani nadpisać biegów. · source: https://developers.cloudflare.com/workers/static-assets/
- **Darmowy zapas, gdy właściciel odmówi płatnego planu**: tak. Żądania o pliki statyczne są darmowe i bez limitu, a kilkanaście plików mieści się w limicie 20 000 plików i 25 MiB na plik darmowego planu. Cloudflare opisuje adres `workers.dev` jako przeznaczony do projektów osobistych i hobbystycznych, co pasuje do aplikacji jednej osoby. · source: https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/ i https://developers.cloudflare.com/workers/platform/limits/

## Operational Story

- **Preview deploys**: workflow GitHub Actions dla gałęzi innej niż główna uruchamia `cloudflare/wrangler-action@v4` z poleceniem `versions upload` i podaje adres wersji w przebiegu CI; adres jest publiczny albo (po włączeniu Cloudflare Access) dostępny po zalogowaniu na konto właściciela. Na tym samym adresie sprawdza się scenariusz z PRD w dwóch rozdzielczościach.
- **Secrets**: dwa sekrety, `CLOUDFLARE_API_TOKEN` (token z uprawnieniem „Edit Cloudflare Workers”, ograniczony do jednego konta) i `CLOUDFLARE_ACCOUNT_ID`, w sekretach repozytorium GitHub; ustawia je sesja dostępów poleceniem `gh secret set`, a wartość wpisuje właściciel poleceniem, które prosi o nią bez wypisywania. Aplikacja nie ma własnych sekretów. Rotacja: nowy token w panelu Cloudflare i ponowne `gh secret set`.
- **Rollback**: `npx wrangler rollback` wraca do poprzedniej wersji (tworzy nowe wdrożenie z wybraną wersją na 100% ruchu); dostępnych jest 100 ostatnich wersji, a czas cofnięcia to sekundy. Aplikacja nie ma bazy ani migracji, więc cofnięcie nie dotyka biegów (leżą w telefonie). Dokładna składnia `wrangler rollback` nie była widoczna na odczytanych stronach: sprawdzić przy pierwszym wdrożeniu (wpis w „Sprawy odłożone”).
- **Approval**: człowieka wymaga założenie konta Cloudflare, utworzenie tokenu i wpisanie go do sekretu, włączenie Access (gdy jest za darmo) oraz pierwsze „Wdrażamy”. Agent może bez pytania wysyłać podgląd gałęzi i, po przejściu CI, wdrażać z gałęzi głównej oraz cofać wersję.
- **Logs**: dziennik budowy i wdrożenia to dziennik przebiegu GitHub Actions: `gh run list --workflow deploy.yml` i `gh run view <id> --log`. Wersje i wdrożenia: `npx wrangler versions list` i `npx wrangler deployments list` (tylko odczyt). Aplikacja nie ma skryptu serwera, więc nie ma logów działania na serwerze; błędy strony widać tylko w przeglądarce.

## Wdrożenie

- workflow: deploy.yml
- krok wdrożenia: Wdrożenie na Cloudflare
- narzędzia z sekretami: cloudflare/wrangler-action
- sekret: gh secret set CLOUDFLARE_API_TOKEN < CLOUDFLARE_API_TOKEN
- sekret: gh secret set CLOUDFLARE_ACCOUNT_ID < CLOUDFLARE_ACCOUNT_ID
- cofnięcie: npx wrangler rollback
- adres: https://dziennik-biegow.<subdomena-konta>.workers.dev (nazwa subdomeny powstaje przy zakładaniu konta Cloudflare; wpisuje ją sesja dostępów)
- punkt zdrowia: https://dziennik-biegow.<subdomena-konta>.workers.dev/ (strona główna; aplikacja nie ma ustawień, których brak trzeba zgłaszać kodem 503)
- kopia: brak
- przywrócenie: brak
- przeniesienie: brak
- porównanie: brak

## Risk Register

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Adresy podglądu i produkcji są publiczne, dopóki Cloudflare Access nie jest włączony; sprawa zapisana w rejestrze ograniczeń | H | L | Nie ma tam biegów (zostają w telefonie), a kod jest w publicznym repo; włączyć Access na podglądach przy zakładaniu konta, gdy jest za darmo, i nie włączać na produkcji (bez logowania z założenia) |
| Cloudflare steruje nowe strony do Workers, a nie do Pages; podpowiedź „cloudflare-pages” z tech-stack.md jest nieaktualna | H | L | Użyć Workers Static Assets, nie Pages; przy pierwszym wdrożeniu jeszcze raz przeczytać https://developers.cloudflare.com/workers/static-assets/ |
| Darmowy plan Zero Trust (Access) może wymagać karty albo mieć limit użytkowników, którego nie udało się potwierdzić | M | L | Sprawdzić przy zakładaniu konta; gdy wymaga karty, zostawić podgląd publiczny (nic w nim nie ma poza kodem z publicznego repo) i nie podawać karty bez zgody właściciela |
| Wersja Wranglera (4.x) zmienia flagi i polecenia (`wrangler preview` od 4.135.0; `wrangler deploy <katalog>` działa tylko interaktywnie, nie w CI) | M | M | Katalog plików wpisać w `wrangler.jsonc` (`assets.directory`), przypiąć `wranglerVersion` w kroku akcji do wersji 4.x z dnia pierwszego wdrożenia, a Wranglera nie dodawać do `package.json` (CI sam go pobiera, więc audyt zależności szkieletu go nie obejmuje) |
| Pierwsza publikacja nie może iść poleceniem `versions upload` (aplikacja jeszcze nie istnieje) | M | L | Pierwsze wdrożenie poleceniem `wrangler deploy` z gałęzi głównej, podgląd gałęzi dopiero po nim |
| Token API z za szerokimi uprawnieniami wycieka z sekretów repo | L | H | Token tylko „Edit Cloudflare Workers” na jednym koncie, nigdy w repo ani w pliku; sekret ustawiany poleceniem czytającym wartość z wejścia; po podejrzeniu wycieku wymienić token |
| Adres `workers.dev` odrzuca automatyczne zapytania z domyślną nazwą klienta (np. biblioteka Pythona, błąd 1010) | M | L | Sprawdzać stronę poleceniem `curl` albo przeglądarką Playwright, a w skryptach ustawić własny nagłówek User-Agent |
| Biegi znikają po wyczyszczeniu danych przeglądarki albo na innym telefonie, bo nie mają kopii po stronie serwera | M | M | Znane ograniczenie pierwszej wersji z PRD; hosting niczego nie zapisuje, więc nie ma kopii do przywrócenia; ewentualny eksport to osobna zmiana poza pierwszą wersją |
| Cloudflare zmienia limity darmowego planu albo opis `workers.dev` | L | M | Przed pierwszym wdrożeniem sprawdzić stronę limitów; aplikacja ma kilka plików, więc mieści się z dużym zapasem |

## Getting Started

1. **Lokalnie, bez kont**: instalacja Node.js 22 (mise), pakietów i przeglądarki z tech-stack.md, serwer plików statycznych na porcie 4173 i testy Playwright w dwóch rozdzielczościach. Do szkieletu i testów nie potrzeba konta Cloudflare ani Wranglera.
2. **Plik `wrangler.jsonc` w repo**: `name` `dziennik-biegow`, `compatibility_date` z dnia pierwszego wdrożenia, `assets.directory` wskazuje folder z `index.html`, bez pola `main` (strona czysto statyczna), `preview_urls` włączone. Wranglera nie dodawać do `package.json`. Przed zapisem sprawdzić w https://developers.cloudflare.com/workers/static-assets/ aktualne nazwy pól dla zainstalowanej wersji.
3. **Konta i sekrety (dopiero przy „Wdrażamy”, nie przed szkieletem)**: darmowe konto Cloudflare, nazwa subdomeny `workers.dev`, token API „Edit Cloudflare Workers” ograniczony do tego konta i dwa sekrety repo ustawione poleceniem `gh secret set` (`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`).
4. **Workflow `.github/workflows/deploy.yml`**: dla gałęzi innej niż główna krok `cloudflare/wrangler-action@v4` z poleceniem `versions upload` (adres wersji w dzienniku), dla gałęzi głównej ten sam krok o nazwie „Wdrożenie na Cloudflare” z poleceniem `deploy`, z przypiętym `wranglerVersion`; po wdrożeniu `curl -fsS --retry 5 <punkt zdrowia>`.
5. **Pierwsze wdrożenie i sprawdzenie**: pierwsza publikacja z gałęzi głównej poleceniem `deploy`, potem sprawdzić scenariusz z PRD (bieg 5,2 km w 28:36 daje 5:30 min/km, trzy biegi dają 23,5 km) pod adresem produkcji, a cofnięcie przećwiczyć na podglądzie poleceniem `npx wrangler rollback`.

## Sprawy odłożone

- Czy darmowy plan Cloudflare Access obejmuje ochronę podglądów bez karty i ilu użytkowników, ustala się przy zakładaniu konta; bez tego podgląd zostaje publiczny (wpis o ochronie podglądu i produkcji jest w rejestrze ograniczeń `context/foundation/limitations.md`).
- Dokładna składnia `wrangler rollback` (bez wersji i z wersją) oraz to, że `wrangler versions upload` nie działa przed pierwszym `wrangler deploy`: do potwierdzenia w https://developers.cloudflare.com/workers/configuration/versions-and-deployments/rollbacks/ w kawałku, który wdraża. Do tego czasu pole `cofnięcie` w sekcji „Wdrożenie” jest założeniem.
- Najnowsza wersja Wranglera i wymagana wersja Node.js nie zostały potwierdzone (strona npm odrzuciła odczyt); wersję przypiąć przy pierwszym wdrożeniu.

## Polecenia na serwerze

- brak
