# Noc cudów

Świąteczna animacja w HTML, CSS i czystym JavaScripcie. Cały obraz, także napis „Wesołych Świąt”, powstaje w Canvas 2D. Scena działa offline, bez instalowania pakietów, serwera i zewnętrznych zasobów. Jest bez dźwięku.

## Uruchomienie

Rozpakuj archiwum i otwórz **index.html** w aktualnej przeglądarce. Zachowaj wszystkie pliki w jednym katalogu. Aby wyświetlić stronę na własnym hostingu statycznym, skopiuj do niego zawartość katalogu.

## Sterowanie

- **Enter** lub gwiazda na choince uruchamia pokaz świateł.
- **Spacja** wstrzymuje i wznawia ruch.
- **F** przełącza pełny ekran, gdy przeglądarka na to pozwala. Sterowanie zniknie po chwili bezczynności. Porusz myszą albo dotknij ekranu, żeby je przywrócić.
- **S** przełącza opady między zwykłym śniegiem, zamiecią i pogodnym niebem.
- Kliknij gałęzie, by zmienić kolory świateł. Wypróbuj też prezenty, lokomotywę, bałwanka, liska, domki, księżyc i puste niebo.
- **Tab** umożliwia przechodzenie między przyciskami. Naciśnięcie spacji lub Enter na wybranym przycisku uruchamia jego funkcję.

Jeśli w systemie włączono ograniczenie ruchu, animacja zacznie się od zatrzymanej klatki. Włącz odtwarzanie przyciskiem w prawym dolnym rogu.

## Gdzie wprowadzać zmiany

| Plik | Zawartość |
| --- | --- |
| index.html | Elementy strony, ikony, etykiety, kolejność skryptów |
| noc.css | Wygląd przycisków, skupienie klawiatury, układ mobilny |
| paint.js | Narzędzia rysowania, gradienty, poświaty i liternictwo |
| village.js | Góry, księżyc, wioska, domy, śnieg na ziemi i tory |
| fir.js | Gałęzie, bombki, palety lampek, prezenty i gwiazda |
| actors.js | Mikołaj, renifery, pociąg, lisek, bałwanek i dekoracje na brzegach kadru |
| night.js | Kamera, zegar, zorza, śnieg, efekty, sterowanie i harmonogram |

Początek układu współrzędnych znajduje się na środku górnej krawędzi. Wysokość obrazu ma 1000 jednostek. Współrzędne poziome biegną od −X do X. Zegar t i przyrost czasu step są wyrażone w sekundach.

W tablicy **showSchedule** w pliku **night.js** każdy wpis określa czas od rozpoczęcia pokazu, pozycję poziomą jako część połowy szerokości kadru, wysokość mierzoną od góry i numer palety. Funkcja **surprise** decyduje o kolejności samoczynnych zdarzeń. Palety lampek są w tablicy **garlands** w pliku **fir.js**.

Zmiany w statycznych warstwach zobaczysz po przeładowaniu strony. Silnik rysuje je w pamięci, a następnie składa z ruchomymi elementami przy każdej klatce. Po ukryciu karty odtwarzanie zatrzymuje się do czasu powrotu.
