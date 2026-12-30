# Gra na telefonach

Wersja internetowa wymaga jednej instancji Node.js, HTTPS, obsługi Socket.IO z WebSocket i trwałego katalogu /data. Dockerfile uruchamia serwer w trybie online. Ustaw PORT (domyślnie 3000), PUBLIC_URL (pełny adres HTTPS bez ścieżki) i HOST_KEY (losowy sekret, minimum 16 znaków). PUBLIC_URL można pominąć, jeśli środowisko ustawia RAILWAY_PUBLIC_DOMAIN. Endpoint sprawdzający działanie to /healthz.

Trwały wolumen zamontuj w /data. Przy pierwszym starcie aplikacja skopiuje bibliotekę i playlistę z seed. Kolejne uruchomienia zachowają zmiany. Bieżące wyniki i klucze graczy znajdują się w /data/state.json. Kopia wdrożeniowa nie zawiera lokalnych wyników. Po restarcie prowadzący loguje się ponownie.

## Na imprezie

1. W Chrome otwórz stronę gry, wybierz „Prowadzę grę” lub wejdź na /host. Wpisz klucz. Zostaw panel otwarty i podłącz telefon do głośnika. Osoby widzące panel mogą zobaczyć odpowiedzi.
2. Udostępnij link lub pokaż kod QR. Każdy, kto ma adres gry, może dołączyć i zobaczyć publiczne wyniki. Klucz prowadzącego zostaw dla siebie.
3. Na telefonach gości wybierzcie stroje i wpiszcie imiona. Android domyślnie używa uproszczonego podglądu. Można włączyć 3D i wrócić do 2D.
4. W panelu naciśnij „Rozpocznij grę”, a potem „Start”. Jeśli Chrome blokuje odtwarzanie, dotknij filmu. Gdy ktoś się zgłosi, wybierz „Dobrze” albo „Źle”. Po ostatniej rundzie zakończ grę i sprawdź ranking.
5. Opcjonalnie otwórz /tv na osobnym ekranie. Bez niego można prowadzić całą grę z telefonu.

Uruchomienie lokalne bez PUBLIC_URL i HOST_KEY zachowuje blokadę panelu dla urządzeń innych niż komputer serwera. Nie wystawiaj tego trybu przez proxy.
