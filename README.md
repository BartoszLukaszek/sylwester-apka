# Sylwester Apka

Muzyczny teleturniej z panelem prowadzącego, kreatorem graczy i sceną 3D. Aplikacja zawiera opcjonalne akcesoria 18+. Startowa playlista ma 202 pozycje z odnośnikami do YouTube.

## Uruchomienie lokalne

Użyj Node.js 24 i npm. W katalogu projektu wykonaj kolejno

```sh
npm ci
npm run build
npm start
```

Na komputerze otwórz [panel prowadzącego](http://localhost:3000/host) i [ekran TV](http://localhost:3000/tv). Gracze skanują kod QR w tej samej sieci Wi-Fi. Na macOS można też uruchomić grę poleceniem `npm run impreza` po instalacji zależności.

## Hosting i dane

Zobacz [instrukcję wdrożenia](ONLINE.md). Katalog `seed` zawiera startową bibliotekę i playlistę dla wersji internetowej. Bieżące wyniki i dane sesji są zapisywane poza repozytorium. Klucz prowadzącego ustaw jako zmienną środowiskową hostingu.

## Testy

```sh
npm run typecheck
npm test
```
