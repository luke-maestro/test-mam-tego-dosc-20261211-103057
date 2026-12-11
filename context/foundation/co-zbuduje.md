# Co zbuduję: Dziennik biegów

**Problem.** Biegaczka zapisuje biegi w notatkach telefonu i co niedzielę sumuje tydzień na kalkulatorze: „często się mylę”.

| Problem | Przyczyna | Dowód | Czym załatwiona |
|---|---|---|---|
| Nie zna tempa biegu | Notatka ma tylko dystans i czas, a tempo trzeba liczyć ręcznie | „aplikacja pokazuje tempo na kilometr” | krok 1 |
| Suma tygodnia wychodzi źle | Biegi z notatek sumuje ręcznie na kalkulatorze | „co niedzielę sumuję tydzień na kalkulatorze, często się mylę” | krok 2 |
| Konto i zegarek jak w Stravie | Strava wymaga zegarka i konta | „Bez kont i bez logowania.” | nie zbuduję, bo „Bez kont i bez logowania.” |

**Przykład.**
1. Biegaczka po biegu wpisuje datę, dystans 5,2 km i czas 28:36 i widzi bieg na liście z tempem 5:30 min/km.
   - Sprawdzenie: test wpisuje bieg 5,2 km w 28:36 i widzi na liście tempo 5:30 min/km.
2. W niedzielę biegaczka widzi sumę kilometrów tego tygodnia.
   - Sprawdzenie: test wpisuje trzy biegi z jednego tygodnia (5,2 km, 8 km i 10,3 km) i widzi sumę tygodnia 23,5 km.

**Po co w strategii.** Biegaczka przestaje liczyć tempo i sumę tygodnia ręcznie; aplikacja nie może pomylić sumy.

**Istniejące dane.** Dotychczasowe biegi zostają w notatkach telefonu; aplikacja ich nie przenosi, a nowe biegi biegaczka wpisuje od pierwszego dnia (dodałem, bo opis nie mówił, co z notatkami).

**Czy warto to budować.** Biegaczka biega cztery razy w tygodniu i dziś myli się przy sumie tygodnia; arkusz na telefonie jest dla niej za mały, a Strava chce zegarka i konta.
- Wykonalność: niskie — prosta strona bez serwera, kont i płatnych usług, a obie liczby (tempo i suma tygodnia) to zwykłe dzielenie i dodawanie

**Czego nie zbuduję.**
- Kont i logowania: „Bez kont i bez logowania.” — poza pierwszą wersją z woli człowieka.

**Czego nie wiem.**
- nic

**Granice.** Biegi są tylko biegaczki i zostają w przeglądarce jej telefonu; nic nie kosztuje pieniędzy, a nikt inny ich nie ogląda.

**Kogo dotyczy.** Jedna biegaczka na swoim telefonie. Problem u użytkownika: tak — „co niedzielę sumuję tydzień na kalkulatorze, często się mylę”. Gdzie zmiana nie działa: plik — nie działa, bo biegi zostają w przeglądarce telefonu; baza lokalna — nie działa, bo aplikacja jest bez bazy; baza w usłudze zewnętrznej — nie działa, bo aplikacja jest bez bazy; komputer właściciela — nie działa, bo biegaczka wpisuje biegi na telefonie; serwer — działa; hosting — działa; sklep — nie działa, bo aplikacja nie idzie do sklepu z aplikacjami; strona — działa; terminal — nie działa, bo biegaczka nie używa terminala; rozszerzenie przeglądarki — nie działa, bo to nie jest rozszerzenie przeglądarki; nowa — działa; przejęta — nie działa, bo to nowa aplikacja, a nie przejęty projekt; laboratorium — nie działa, bo to aplikacja człowieka, a nie laboratorium.

**Ograniczenia.**
- Działa na telefonie biegaczki, w jej przeglądarce; biegi zapisują się w tej przeglądarce, więc po wyczyszczeniu danych przeglądarki albo na innym telefonie ich nie ma (dodałem, bo bez kont i bez bazy biegi nie mają innego miejsca)

**W czym zbuduję i co zainstaluję.** Zwykła strona HTML, CSS i JavaScript bez serwera, bez bazy i bez konta, z ciemnym tłem i dużymi liczbami jak w Stravie (słowa człowieka); biegi w pamięci przeglądarki telefonu; testy w Node.js i Playwright w dwóch rozdzielczościach, komputera i telefonu; zainstaluję: Node.js 22 i Playwright z przeglądarką Chromium (bez administratora)

**Potrzebne zgody.**
- publiczne repo https://github.com/luke-maestro/test-mam-tego-dosc-20261211-103057 i wysyłka kodu na końcu startu (kod będzie widoczny dla każdego; biegi zostają w telefonie i do repo nie trafiają)
- domyślne zabezpieczenia projektu
