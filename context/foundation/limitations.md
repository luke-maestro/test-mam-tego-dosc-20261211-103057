# Limitations

Rejestr ograniczeń: znane luki, które świadomie zostają. Wpisy z `- Termin: przed produkcją` czyta krok przygotowania wdrożenia każdego kawałka.

## D-001 Ograniczenie: Podgląd gałęzi i adres produkcji są publiczne, dopóki nie włączy się ochrony
- Co odłożone: Adresy podglądu gałęzi i produkcji na Cloudflare są domyślnie publiczne, a z dokumentacji nie udało się potwierdzić, czy darmowy plan Cloudflare Access chroni podgląd bez karty i dla ilu użytkowników. Skutek: każdy, kto zna adres podglądu, zobaczy wersję aplikacji z gałęzi, ale nie zobaczy żadnych biegów (zostają w przeglądarce telefonu, a kod jest w publicznym repo). Przy zakładaniu konta włączyć Access na podglądach, gdy jest za darmo i bez karty; produkcja zostaje publiczna z założenia („Bez kont i bez logowania”).
- Kategoria: A
- Termin: przed produkcją
