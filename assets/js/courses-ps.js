/* Ścieżka 01 — Photoshop */
(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.WD;

  c({
    id: "fundamenty",
    path: "photoshop",
    title: "Fundamenty Photoshopa",
    subtitle: "Interfejs, dokumenty i warstwy — fundament, na którym stoi każdy projekt.",
    description: "Zaczynamy od rzeczy, które profesjonaliści robią odruchowo: porządek w panelach, świadome ustawienia dokumentu i praca na warstwach. Po tym kursie Photoshop przestaje być zbiorem przycisków, a staje się przewidywalnym narzędziem.",
    level: "Podstawy",
    hours: 3.5,
    palette: ["#5b7cfa", "#7ee0c3"],
    motif: "layers",
    outcomes: [
      "Ustawisz workspace pod retusz i malowanie w kilka sekund.",
      "Dobierzesz rozdzielczość, profil koloru i głębię bitową bez zgadywania.",
      "Zbudujesz obraz na warstwach, grupach i obiektach inteligentnych.",
      "Opanujesz selekcje, transformacje i pracę niezniszczeniową."
    ],
    modules: [
      {
        title: "Poznaj warsztat",
        lessons: [
          l("f-01", "Interfejs, który pracuje za Ciebie", 9, 40,
            "Zamiast walczyć z panelami, ustawisz warsztat raz i zapomnisz o bałaganie.",
            [
              lead("Większość osób otwiera Photoshopa i widzi czterdzieści siedem przycisków. Profesjonaliści widzą trzy strefy: narzędzia, płótno i kontrolę. Gdy to rozdzielisz, interfejs przestaje przeszkadzać."),
              h("Trzy strefy, jedna logika"),
              p("Po lewej masz narzędzia — od zaznaczania po pędzel. Pośrodku dokument, czyli jedyne miejsce, w którym powstaje obraz. Po prawej panele: warstwy, historia, właściwości, próbki. Każda czynność przechodzi przez te same trzy strefy, niezależnie od tego, czy retuszujesz portret, czy malujesz koncept."),
              list(
                "Pasek narzędzi — trzymaj zwinięty do dwóch kolumn i ucz się skrótów zamiast klikania.",
                "Dokument — powiększaj do 100% (Ctrl/Cmd + 1), żeby oceniać piksele, nie złudzenia.",
                "Panele — Warstwy zawsze na wierzchu. Historia tuż pod nimi. Reszta tylko wtedy, gdy pracujesz."
              ),
              h("Skróty, które zostają w palcach"),
              p("Nie musisz znać wszystkich. Pięć poniższych skrótów oszczędza więcej czasu niż jakikolwiek plugin."),
              keys(["V", "Move"], ["B", "Pędzel"], ["Ctrl/Cmd + T", "Transformacja"], ["Tab", "Ukryj panele"], ["F", "Tryb pełnoekranowy"]),
              tip("Zbuduj własny workspace", "Przeciągnij Warstwy, Właściwości i Historię w jedno miejsce, a następnie zapisz układ przez Window → Workspace → New Workspace. Osobny profil „Retusz” i „Malowanie” zmieniasz jednym kliknięciem."),
              warn("Nie instaluj wtyczek, dopóki nie opanujesz podstaw. Większość problemów początkujących to nie brak narzędzi, a brak porządku w pliku."),
              exercise("Ustaw warsztat w 10 minut", "Zamknij wszystko, czego nie używasz, i zbuduj środowisko pracy od zera.", "Zapisz workspace pod nazwą „Warsztat”", "Ustaw Warstwy na górze prawej kolumny", "Przełącz się na tryb pełnoekranowy i wróć skrótem F")
            ]
          ),
          l("f-02", "Dokument, piksele i kolor", 11, 40,
            "Trzy decyzje na starcie decydują o tym, czy plik będzie ostry, szybki i gotowy do druku.",
            [
              lead("Najdroższy błąd w Photoshopie popełnia się przed narysowaniem pierwszej kreski: w złym dokumencie. Za mały, za duży, w złym profilu — każdy z tych błędów wraca później z odsetkami."),
              h("Piksel to nie punkt"),
              p("Piksel to jednostka obrazu. PPI (pixels per inch) opisuje, jak gęsto piksele zostaną rozłożone w druku — nie zmienia ich liczby. Dlatego plik 3000 × 2000 px ma sens zarówno przy 72 ppi na ekranie, jak i przy 300 ppi w druku; zmienia się tylko fizyczny rozmiar wydruku."),
              h("Trzy decyzje przy Nowym dokumencie"),
              steps(
                "Wybierz przeznaczenie: ekran (sRGB, 72 ppi), druk (Adobe RGB, 300 ppi) albo matte painting (16 bitów, sRGB).",
                "Ustaw piksele, nie centymetry. 1920 × 1080 px to bezpieczny start dla sieci; 3000 px na dłuższym boku dla portfolio.",
                "Włącz 16 bitów, jeśli planujesz mocniejszy grading. Więcej danych tonalnych to mniej „pasków” na gradiencie."
              ),
              tip("Profil koloru ma znaczenie", "Do publikacji w sieci pracuj w sRGB. Adobe RGB przydaje się w druku i przy fotografii, ale wysłany bez konwersji do przeglądarki wygląda wyblakle. Konwertuj świadomie: Edit → Convert to Profile."),
              warn("Nie skaluj w górę zdjęcia, które ma trafić na billboard. Photoshop wygładzi piksele, ale nie wymyśli detalu. Lepiej wrócić po lepszy plik źródłowy."),
              keys(["Ctrl/Cmd + Alt + I", "Rozmiar obrazu"], ["Ctrl/Cmd + Alt + C", "Rozmiar płótna"], ["Ctrl/Cmd + 1", "Powiększenie 100%"], ["Ctrl/Cmd + 0", "Dopasuj do ekranu"]),
              exercise("Dwa dokumenty, dwa światy", "Utwórz plik pod stronę internetową i plik pod druk A4. Porównaj realny rozmiar wydruku w oknie Image Size.", "1920 × 1080 px, sRGB, 72 ppi", "2480 × 3508 px, Adobe RGB, 300 ppi", "Sprawdź, jak zmienia się rozmiar w cm bez zmiany liczby pikseli")
            ]
          ),
          l("f-03", "Warstwy — logika stosu", 10, 40,
            "Warstwy to nie lista plików. To kolejność, przez którą czytamy cały obraz.",
            [
              lead("Warstwa to przezroczysta folia. Każda kolejna zasłania to, co pod nią — albo miesza się z tym według wybranego trybu. Zrozumienie tej jednej zasady rozwiązuje większość problemów z plikami, które „same się psują”."),
              h("Kolejność to treść"),
              p("Górna warstwa wygrywa. Dlatego cień musi leżeć nad ciałem, mgła nad górami, a napis nad tłem. Grupy nie są kosmetyką: pozwalają nadać wspólną maskę, krycie i tryb mieszania całej scenie."),
              list(
                "Nazywaj warstwy. „Layer 14 copy 3” to dług, który spłacisz o 2:00 w nocy.",
                "Grupuj według funkcji: tło, postacie, światło, atmosfera, korekcje.",
                "Trzymaj korekcje na górze stosu, żeby działały na całość — chyba że celowo chcesz je ograniczyć maską."
              ),
              h("Tryb mieszania to decyzja, nie ozdoba"),
              p("Krycie mówi, ile warstwy widzisz. Tryb mieszania mówi, jak się zachowa. Multiply przyciemnia i zagęszcza cienie, Screen rozjaśnia, Overlay wzmacnia kontrast. Zanim sięgniesz po nową warstwę, sprawdź, czy istniejąca nie potrzebuje po prostu innego trybu."),
              demo("blend"),
              tip("Smart Object od pierwszej minuty", "Kliknij warstwę prawym przyciskiem → Convert to Smart Object, zanim zastosujesz filtr lub transformację. Wrócisz do oryginału bez utraty jakości, a filtry zostaną edytowalne."),
              keys(["Ctrl/Cmd + J", "Duplikuj warstwę"], ["Ctrl/Cmd + G", "Grupuj"], ["Alt + klik na ikonę oka", "Izoluj warstwę"], ["Ctrl/Cmd + E", "Scal w dół"]),
              exercise("Rozbierz obraz na warstwy", "Otwórz dowolne zdjęcie i odtwórz jego strukturę bez używania gumki.", "Tło, postać, światło, atmosfera — minimum cztery warstwy", "Każda warstwa ma opisową nazwę", "Całość zamknięta w grupie z sensowną nazwą")
            ]
          ),
          l("f-04", "Zaznaczenia i transformacje", 12, 40,
            "Precyzyjne zaznaczenie to połowa sukcesu w retuszu i najczęstszy powód, dlaczego coś „wygląda źle”.",
            [
              lead("Zaznaczenie to umowa z Photoshopem: „od teraz zmieniasz tylko ten fragment”. Im lepiej ją zawrzesz, tym mniej pracy poprawkowej. Featherowanie nie naprawi złego obrysu — tylko rozmyje błąd."),
              h("Cztery narzędzia, cztery sytuacje"),
              list(
                "Marquee (M) — proste kształty, kadrowanie, bloki. Shift dodaje, Alt odejmuje.",
                "Lasso (L) — szybkie, nieregularne obszary; Lasso polygonalne do krawędzi architektury.",
                "Object Selection — jednym kliknięciem wybiera obiekt, świetny start do dalszej korekty.",
                "Quick Selection (W) — malujesz zaznaczenie pędzlem; idealne do włosów i tkanin."
              ),
              h("Transformacja bez utraty jakości"),
              steps(
                "Zaznacz obszar lub całą warstwę i włącz Free Transform (Ctrl/Cmd + T).",
                "Przytrzymaj Shift, aby zachować proporcje; Alt, aby skalować od środka.",
                "Kliknij prawym przyciskiem → Warp, gdy chcesz dopasować siatkę do perspektywy.",
                "Zatwierdź Enterem. Jeśli skalujesz smart object, możesz wrócić do oryginału w każdej chwili."
              ),
              warn("Każda zwykła transformacja niszczy piksele. Jeśli powtórzysz ją pięć razy, obraz straci ostrość. Smart Object rozwiązuje problem raz na zawsze."),
              keys(["M", "Marquee"], ["L", "Lasso"], ["W", "Quick Selection"], ["Ctrl/Cmd + D", "Odznacz"], ["Shift + F6", "Feather"]),
              exercise("Wytnij obiekt bez gumki", "Użyj Object Selection, a następnie popraw krawędź maską. Gumka nie może wziąć udziału.", "Zaznacz obiekt na zdjęciu", "Zamień zaznaczenie na maskę warstwy", "Popraw krawędź czarnym i białym pędzlem na masce")
            ]
          ),
          l("f-05", "Workflow niezniszczeniowy", 13, 40,
            "Pracuj tak, żeby po tygodniu móc wrócić do pliku i zmienić każdą decyzję.",
            [
              lead("Dobra praca w Photoshopie nie polega na tym, że niczego nie da się zepsuć. Polega na tym, że wszystko da się cofnąć. To różnica między plikiem, który wysyłasz klientowi, a plikiem, do którego wracasz po jego uwagach."),
              h("Cztery warstwy kontroli"),
              list(
                "Adjustment Layer — korekta koloru lub kontrastu, którą można wyłączyć w każdej chwili.",
                "Layer Mask — ukrywanie fragmentów bez ich usuwania.",
                "Smart Filter — filtr, który można zmienić lub wyłączyć po fakcie.",
                "Smart Object — źródło obrazu, do którego zawsze wracasz."
              ),
              h("Maska zamiast gumki"),
              steps(
                "Dodaj warstwę z treścią i kliknij ikonę maski na dole panelu Warstwy.",
                "Czarny pędzel ukrywa, biały odsłania. Alt + klik na maskę pokazuje ją w całości.",
                "Rozmyj krawędź, malując miękkim pędzlem o niskim kryciu — to daje naturalne przejścia.",
                "Nigdy nie usuwaj maski, dopóki nie jesteś pewien, że nie wrócisz do ukrytego fragmentu."
              ),
              tip("Korekty na własnej warstwie", "Zamiast Image → Adjustments używaj warstwy korekcyjnej. Curves, Hue/Saturation i Color Balance działają wtedy na wszystko poniżej, a Ty zachowujesz pełną kontrolę."),
              keys(["Ctrl/Cmd + Shift + N", "Nowa warstwa"], ["Alt + klik na maskę", "Pokaż maskę"], ["Ctrl/Cmd + Alt + Shift + E", "Scal kopię"], ["Ctrl/Cmd + Z", "Cofnij"]),
              exercise("Przebuduj plik na nowo", "Otwórz dowolny projekt i zamień każdą destrukcyjną operację na warstwę korekcyjną lub maskę.", "Minimum dwie warstwy korekcyjne", "Jedna maska z miękką krawędzią", "Jeden Smart Filter na obiekcie inteligentnym")
            ]
          )
        ]
      }
    ],
    quiz: {
      title: "Quiz: fundamenty",
      questions: [
        {
          q: "Który tryb mieszania najlepiej rozjaśni obraz, zachowując naturalne przejścia w światłach?",
          options: ["Multiply", "Screen", "Difference", "Darken"],
          answer: 1,
          explain: "Screen rozjaśnia przez odwrócenie i mnożenie wartości — jaśniejsze piksele dają jaśniejszy wynik, a przejścia pozostają miękkie. Multiply przyciemnia."
        },
        {
          q: "Co robi maska warstwy?",
          options: ["Trwale usuwa fragmenty obrazu", "Ukrywa fragmenty bez ich usuwania", "Zmienia rozdzielczość warstwy", "Scala warstwę z tłem"],
          answer: 1,
          explain: "Maska to kanał w skali szarości: biel pokazuje, czerń ukrywa. W każdej chwili możesz odwrócić decyzję, malując maskę ponownie."
        },
        {
          q: "Jaka rozdzielczość jest standardem dla zdjęcia przeznaczonego do druku?",
          options: ["72 ppi", "150 ppi", "300 ppi", "600 ppi"],
          answer: 2,
          explain: "300 ppi to standard dla druku offsetowego i większości publikacji. 72 ppi dotyczy ekranów; 600 ppi stosuje się tylko w specjalnych przypadkach."
        },
        {
          q: "Który format zapisze warstwy, maski i obiekty inteligentne?",
          options: ["JPG", "PNG", "PSD", "GIF"],
          answer: 2,
          explain: "PSD (lub PSB dla bardzo dużych plików) zachowuje pełną strukturę projektu. JPG i PNG spłaszczają obraz do jednej warstwy."
        }
      ]
    }
  });

  c({
    id: "maski",
    path: "photoshop",
    title: "Maski i selekcje precyzyjne",
    subtitle: "Wycinanie bez kompromisów: włosy, futro, szkło i wszystko, co ma skomplikowaną krawędź.",
    description: "Maska to serce niezniszczeniowego workflow. Nauczysz się myśleć w kanałach, dopracowywać krawędzie bez utraty detalu i używać ścieżek tam, gdzie piksel nie wystarcza.",
    level: "Średni",
    hours: 4,
    palette: ["#7ee0c3", "#5b7cfa"],
    motif: "rings",
    outcomes: [
      "Będziesz budować maski od zera i naprawiać je bez pośpiechu.",
      "Wytniesz włosy i futro w Select and Mask bez brudnych obrysów.",
      "Wykorzystasz kanały i luminancję do trudnych selekcji.",
      "Stworzysz maski wektorowe długopisem i ścieżkami."
    ],
    modules: [
      {
        title: "Logika maski",
        lessons: [
          l("m-01", "Maska to nie gumka", 12, 45,
            "Zanim wejdziesz w zaawansowane selekcje, musisz poczuć, czym naprawdę jest maska.",
            [
              lead("Gumka usuwa piksele. Maska ich tylko nie pokazuje. Brzmi jak drobiazg, ale to różnica między plikiem, który można poprawić za miesiąc, a plikiem, który trzeba robić od nowa."),
              h("Jeden kanał, dwie wartości"),
              p("Maska warstwy to obraz w skali szarości. Biel oznacza pełną widoczność, czerń pełne ukrycie, a szarość częściową przezroczystość. Krawędź maski to po prostu gradient — im łagodniejszy, tym bardziej naturalne przejście."),
              steps(
                "Dodaj maskę do warstwy ikoną na dole panelu Warstwy.",
                "Maluj czarnym pędzlem, żeby ukrywać, białym, żeby odsłaniać.",
                "Kliknij maskę z Alt, by zobaczyć ją jako obraz. Wróć tym samym skrótem.",
                "Rozmyj krawędź pędzlem o niskim Flow, nie filtrem Gaussian Blur — zachowasz kontrolę."
              ),
              tip("Pracuj na kopii maski", "Zanim zaczniesz agresywnie malować, zduplikuj maskę (Ctrl/Cmd + J na masce). Jeśli przesadzisz, wracasz do wersji wyjściowej jednym kliknięciem."),
              warn("Czarny pędzel na masce nie działa, gdy aktywna jest warstwa, a nie maska. Zawsze sprawdzaj, czy wokół miniaturki maski widnieje biała ramka."),
              keys(["Alt + klik na maskę", "Podgląd maski"], ["Ctrl/Cmd + I", "Odwróć maskę"], ["Shift + klik na maskę", "Wyłącz maskę"], ["\\", "Maluj szybko maską"]),
              exercise("Maska w praktyce", "Wytnij prosty obiekt i zbuduj jego cień wyłącznie na masce.", "Maska z miękką krawędzią", "Osobna warstwa na cień", "Cień przyciemniony Multiply i ograniczony maską")
            ]
          ),
          l("m-02", "Select and Mask — krawędzie bez kompromisu", 14, 45,
            "Najważniejsze okno w całym Photoshopie, jeśli zarabiasz na wycinaniu.",
            [
              lead("Select and Mask to nie jeden przycisk. To zestaw decyzji: ile detalu zostawić, jak bardzo wygładzić krawędź i co zrobić z pikselami, które zabrały kolor tła. Większość błędów wynika z pośpiechu, nie z braku funkcji."),
              h("Kolejność ma znaczenie"),
              p("Najpierw zgrubne zaznaczenie, potem Refine Edge, na końcu maska. Jeśli zaczniesz od detalu na złym obrysie, każde kolejne suwaki tylko pogorszą efekt."),
              steps(
                "Zaznacz obiekt narzędziem Object Selection lub Quick Selection.",
                "Wejdź w Select and Mask i ustaw View na On Layers lub Black & White.",
                "Zwiększ Radius dla miękkich krawędzi, Feather zostaw na 0–0,5 px.",
                "Włącz Decontaminate Colors, żeby usunąć kolor tła z półprzezroczystych pikseli.",
                "Wyjście ustaw na New Layer with Layer Mask — nigdy nie wypalaj w piksele."
              ),
              tip("Włosy i futro", "Zamiast zwiększać Radius, pomaluj trudne obszary narzędziem Refine Edge Brush. Działa lokalnie i nie rozmywa konturu skóry. Na koniec sprawdź efekt na czarnym i białym tle."),
              warn("Nie ustawiaj Output na „Selection”. Stracisz najważniejszą zaletę tej operacji — możliwość powrotu do krawędzi."),
              keys(["Shift + F6", "Feather"], ["Ctrl/Cmd + Alt + R", "Select and Mask"], ["[ / ]", "Rozmiar pędzla"], ["X", "Zamień kolor pędzla"]),
              exercise("Wytnij portret z tłem", "Użyj Select and Mask i dopracuj włosy bez rozmywania twarzy.", "Zgrubne zaznaczenie obiektu", "Refine Edge Brush na włosach", "Decontaminate Colors i wyjście do maski")
            ]
          ),
          l("m-03", "Kanały i maski luminancyjne", 15, 45,
            "Kiedy obiekt i tło różnią się jasnością, kanały są szybsze niż jakiekolwiek narzędzie selekcji.",
            [
              lead("Kanały to zapis składowych koloru w skali szarości. Często jeden z nich — najczęściej niebieski lub czerwony — ma wyraźniejszą różnicę między obiektem a tłem niż cały obraz. Wystarczy to wykorzystać."),
              h("Kanał to zapis światła"),
              p("W panelu Channels zobaczysz Red, Green i Blue. Kliknij każdy po kolei i oceń, w którym obiekt najbardziej odcina się od otoczenia. To Twój materiał wyjściowy na maskę."),
              steps(
                "Wybierz kanał o największym kontraście i zduplikuj go.",
                "Wzmocnij kontrast Curves lub Levels, aż obiekt będzie niemal czarno-biały.",
                "Maluj czernią i bielą, żeby oczyścić obszary, które mają być w 100% ukryte lub widoczne.",
                "Ctrl/Cmd + klik na kanał, wróć do RGB i zamień zaznaczenie na maskę."
              ),
              tip("Luminosity masks", "Zapisz maskę luminancyjną jako akcję: trzy kopie kanału i Curves z różnymi punktami odcięcia. Otrzymasz selektywne maski świateł, półcieni i cieni, których użyjesz w każdym projekcie."),
              warn("Kanały nie lubią plików z kompresją JPEG. Ostre artefakty na krawędziach staną się częścią maski. Pracuj na TIFF lub PSD."),
              keys(["Ctrl/Cmd + klik na kanał", "Zaznacz kanał"], ["Ctrl/Cmd + 1/2/3", "Kanały RGB"], ["Ctrl/Cmd + ~", "Wróć do RGB"], ["Ctrl/Cmd + Shift + Alt + E", "Scal kopię"]),
              exercise("Maska z kanału", "Wytnij obiekt, który ma jednolite tło, używając wyłącznie kanału i Curves.", "Kanał o najwyższym kontraście", "Curves do czystej bieli i czerni", "Maska warstwy z gotowego zaznaczenia")
            ]
          ),
          l("m-04", "Pen tool i maski wektorowe", 14, 45,
            "Tam, gdzie liczy się geometria — produkt, architektura, UI — ścieżki biją piksele na głowę.",
            [
              lead("Pen tool jest znienawidzony tylko dlatego, że ludzie próbują go używać jak pędzla. To narzędzie do rysowania krzywych Béziera, nie do malowania. Dwa kliknięcia i przeciągnięcie — reszta to cierpliwość."),
              h("Kotwice i uchwyty"),
              p("Kotwica to punkt na krzywej. Uchwyt to styczna, która mówi, jak krzywa przez nią przechodzi. Krótki uchwyt oznacza ostry zakręt, długi — łagodny łuk. Alt podczas przeciągania łamie symetrię."),
              steps(
                "Wybierz Pen (P) i tryb Path w opcjach narzędzia.",
                "Klikaj kolejne kotwice wzdłuż krawędzi obiektu, przeciągając w miejscach, gdzie krawędź się wygina.",
                "Zamknij ścieżkę, klikając pierwszą kotwicę.",
                "Kliknij prawym przyciskiem → Make Selection z Feather 0,5 px lub od razu użyj ścieżki jako maski wektorowej."
              ),
              tip("Maska wektorowa jest nieskończenie ostra", "Ścieżkę przypinasz do warstwy jako Vector Mask. Możesz ją skalować bez utraty jakości i wracać do edycji kotwic w dowolnym momencie."),
              warn("Nie używaj Magic Wand do produktu o gładkim tle. Krawędź będzie poszarpana, a poprawki zajmą więcej czasu niż narysowanie ścieżki."),
              keys(["P", "Pen"], ["Alt + przeciągnij uchwyt", "Złam symetrię"], ["Ctrl/Cmd + Enter", "Ścieżka → zaznaczenie"], ["Shift + klik", "Dodaj kotwicę"]),
              exercise("Wektorowa maska produktu", "Wytnij przedmiot o wyraźnych krawędziach, używając wyłącznie ścieżki.", "Ścieżka zamknięta i wygładzona", "Maska wektorowa na warstwie", "Ostrożny cień bez brudnej krawędzi")
            ]
          )
        ]
      }
    ],
    quiz: {
      title: "Quiz: maski i selekcje",
      questions: [
        {
          q: "Co oznacza czarny piksel na masce warstwy?",
          options: ["Pełną widoczność", "Pełne ukrycie", "50% przezroczystości", "Błąd maski"],
          answer: 1,
          explain: "Czerń ukrywa, biel pokazuje. Szarość daje częściową przezroczystość, dlatego gradienty na masce tworzą miękkie przejścia."
        },
        {
          q: "Które wyjście z Select and Mask jest najlepsze?",
          options: ["Selection", "New Layer", "New Layer with Layer Mask", "Quick Mask"],
          answer: 2,
          explain: "Wyjście z maską warstwy zachowuje możliwość edycji krawędzi w przyszłości. Wypalanie w piksele odbiera tę możliwość."
        },
        {
          q: "Po co używa się Decontaminate Colors?",
          options: ["Aby wyostrzyć obraz", "Aby usunąć kolor tła z półprzezroczystych pikseli", "Aby zwiększyć rozdzielczość maski", "Aby zmienić profil koloru"],
          answer: 1,
          explain: "Półprzezroczyste piksele na krawędzi często zawierają kolor starego tła. Decontaminate Colors neutralizuje ten efekt i czyści obrys."
        },
        {
          q: "Czym różni się maska wektorowa od pikselowej?",
          options: ["Jest zawsze czarno-biała", "Skaluje się bez utraty jakości", "Nie można jej ukryć", "Działa tylko na tekście"],
          answer: 1,
          explain: "Maska wektorowa opiera się na ścieżce, więc pozostaje ostra przy każdym powiększeniu. Pikselowa zależy od rozdzielczości pliku."
        }
      ]
    }
  });

  c({
    id: "retusz",
    path: "photoshop",
    title: "Retusz portretu",
    subtitle: "Skała, światło i kolor — retusz, który wygląda jak dobra fotografia, nie jak filtr.",
    description: "Najważniejsza umiejętność komercyjnego retuszu: zachować charakter twarzy, usuwając tylko to, co rozprasza. Pracujemy na skórze, oczach, włosach i kolorze, z pełną kontrolą nad każdym pikselem.",
    level: "Średni",
    hours: 4.5,
    palette: ["#ffb37a", "#ff8181"],
    motif: "brush",
    outcomes: [
      "Zbudujesz workflow retuszu od RAW-a do eksportu.",
      "Oczyścisz skórę bez plastikowego efektu.",
      "Wymodelujesz światło techniką Dodge & Burn.",
      "Ujednolicisz kolor skóry i podkręcisz oczy bez przesady."
    ],
    modules: [
      {
        title: "Fundament retuszu",
        lessons: [
          l("r-01", "Retusz, który nie wygląda jak retusz", 12, 45,
            "Zasady, które odróżniają retuszera od osoby z filtrem Beauty.",
            [
              lead("Dobry retusz nie polega na usunięciu wszystkiego. Polega na decyzji, co zostawić. Piegi, zmarszczki i drobne asymetrie są częścią twarzy — usunięcie ich wszystkich tworzy maskę, nie portret."),
              h("Najpierw RAW, potem Photoshop"),
              p("Około 70% pracy nad portretem można wykonać w Camera Raw: ekspozycja, balans bieli, odzyskanie świateł, redukcja szumu, delikatne wygładzenie. Do Photoshopa trafia plik, który jest już dobrze naświetlony i nie wymaga ratowania."),
              steps(
                "Otwórz RAW w Camera Raw i ustaw ekspozycję oraz balans bieli.",
                "Odzyskaj światła i otwórz cienie — bez przesady, kontrast buduj później.",
                "Włącz profil Adobe Color lub własny, dopiero potem wchodź do Photoshopa.",
                "Pracuj w 16 bitach i zachowaj warstwę źródłową jako Smart Object."
              ),
              tip("Zasada jednego retuszu", "Po każdym etapie cofnij się o krok i oceń, czy twarz nadal wygląda jak człowiek. Jeśli nie — cofnij i zacznij od nowa z mniejszą siłą."),
              warn("Nie wygładzaj skóry Gaussian Blur na całej twarzy. Stracisz mikrofrakcję i strukturę, a twarz zamieni się w plastik. Pracuj lokalnie."),
              keys(["Ctrl/Cmd + Shift + A", "Camera Raw"], ["Ctrl/Cmd + Shift + N", "Nowa warstwa"], ["Alt + klik na maskę", "Podgląd"], ["Ctrl/Cmd + Alt + Shift + E", "Scal kopię"]),
              exercise("Analiza przed retuszem", "Zanim cokolwiek zmienisz, wypisz trzy rzeczy do poprawy i trzy do zachowania na zdjęciu.", "Notatka z analizą", "Wersja RAW bez retuszu", "Lista obszarów do pracy")
            ]
          ),
          l("r-02", "Skała, tekstura i frequency separation", 16, 50,
            "Najbardziej znana technika retuszu — i najczęściej używana źle.",
            [
              lead("Frequency separation dzieli obraz na dwie warstwy: kolor i teksturę. To pozwala wygładzić nierówności koloru bez ruszania porów skóry. Brzmi jak magia, ale wymaga dyscypliny, bo łatwo przesadzić."),
              h("Dwie częstotliwości"),
              p("Low frequency to rozmyta kolorystyka. High frequency to detal — pory, włoski, zmarszczki. Wygładzasz wyłącznie low, a high zostaje nietknięte. Jeśli ruszysz high, skóra straci strukturę."),
              steps(
                "Zduplikuj warstwę bazową dwa razy. Dolną nazwij „Low”, górną „High”.",
                "Na warstwie Low zastosuj Gaussian Blur (zwykle 4–8 px przy 24 MP).",
                "Na warstwie High: Image → Apply Image, Source = Low, Blending = Subtract, Scale 2, Offset 128.",
                "Ustaw High na Linear Light i maluj na Low narzędziem Mixer Brush lub Healing.",
                "W razie potrzeby dodaj szum 1–2% na Low, żeby nie było zbyt gładko."
              ),
              tip("Technika 8-bit vs 16-bit", "Frequency separation działa dokładniej w 16 bitach, ale nadal jest operacją destrukcyjną. Zduplikuj całą grupę i wyłącz oryginał — zawsze warto mieć plan B."),
              warn("Healing Brush na warstwie High przenosi teksturę z innego miejsca. Może to wyglądać nienaturalnie, jeśli powtórzysz ten sam fragment. Zmieniaj źródło i wielkość pędzla."),
              keys(["J", "Healing Brush"], ["S", "Clone Stamp"], ["Alt + klik", "Pobierz źródło"], ["[ / ]", "Rozmiar pędzla"]),
              exercise("Skóra bez plastiku", "Wykonaj frequency separation i wygładź wyłącznie kolor, zostawiając pory.", "Dwie warstwy: Low i High", "Wygładzony kolor bez utraty tekstury", "Zdjęcie 100% — brak plastikowego efektu")
            ]
          ),
          l("r-03", "Dodge & Burn", 15, 50,
            "Światło malujesz osobno od koloru. To najbardziej kontrolowana technika retuszu.",
            [
              lead("Dodge & Burn to rozjaśnianie i przyciemnianie wybranych fragmentów, tak jak w ciemni fotograficznej. W Photoshopie robimy to na warstwie 50% szarości w trybie Soft Light — bez dotykania oryginalnych pikseli."),
              h("Warstwa światła"),
              p("Nowa warstwa wypełniona 50% szarością w trybie Soft Light działa jak neutralny filtr. Biały pędzel rozjaśnia, czarny przyciemnia, a warstwa nie zmienia obrazu, dopóki jej nie pomalujesz. Możesz wracać do każdego ruchu."),
              steps(
                "Utwórz warstwę i wypełnij ją 50% szarością.",
                "Ustaw tryb na Soft Light (lub Overlay dla mocniejszego efektu).",
                "Maluj białym pędzlem o niskim Flow (2–5%) w miejsca, które mają łapać światło.",
                "Czarnym buduj cień pod kością policzkową, w oczodołach i przy linii włosów.",
                "Pracuj na powiększeniu 100% i co jakiś czas wyłączaj warstwę, żeby ocenić efekt."
              ),
              tip("Trzy warstwy zamiast jednej", "Podziel pracę na „Dodge”, „Burn” i „Korekta”. Łatwiej kontrolować siłę i wyłączać pojedyncze elementy. Możesz też użyć dwóch warstw z różnym kryciem."),
              warn("Zbyt mocny Dodge wypala skórę i zabija teksturę. Lepiej dziesięć delikatnych przejść niż jeden mocny ruch. Flow 3% to zwykle maximum."),
              keys(["O", "Dodge"], ["Shift + O", "Burn"], ["Alt + klik na warstwę", "Izoluj"], ["Ctrl/Cmd + Shift + N", "Nowa warstwa"]),
              exercise("Rzeźba światłem", "Wymodeluj twarz wyłącznie warstwą 50% szarości. Nie używaj filtrów.", "Warstwa Soft Light", "Minimum trzy przejścia światła", "Porównanie przed/po przy 100%")
            ]
          ),
          l("r-04", "Oczy, usta i kolor skóry", 15, 50,
            "Detale, które decydują o tym, czy portret „żyje”.",
            [
              lead("Oczy przyciągają wzrok, usta nadają wyraz, a kolor skóry scala całość. Trzy mikroobszary, w których można zepsuć lub uratować cały retusz."),
              h("Oczy bez efektu lalki"),
              p("Rozjaśnij białkówkę delikatnie, ale nie do czystej bieli. Podkreśl tęczówkę miejscowo, zachowując jej naturalny kolor. Najważniejszy jest refleks — mały, ostry punkt światła nadaje oku głębię."),
              h("Kolor skóry"),
              p("Skóra nie jest jednym kolorem. Ma chłodne cienie, ciepłe światła i przejścia. Zamiast przesuwać Hue globalnie, użyj maski i warstwy Color Balance lub Selective Color, ograniczonej do obszaru twarzy."),
              list(
                "Oczy: Curve z maską, delikatne rozjaśnienie białkówki i wzmocnienie refleksu.",
                "Usta: nasycenie tylko na czerwieniach, bez zmiany odcienia całego zdjęcia.",
                "Skóra: wyrównaj czerwienie i pomarańcze w Hue/Saturation z maską.",
                "Włosy: selektywne rozjaśnienie pasm, nie całej fryzury."
              ),
              tip("Sprawdź na skórze i w skali szarości", "Wyłącz kolor (Ctrl/Cmd + Y), żeby ocenić relacje jasności. Potem wróć do koloru i sprawdź, czy odcień skóry jest spójny na całej twarzy."),
              keys(["Ctrl/Cmd + U", "Hue/Saturation"], ["Ctrl/Cmd + B", "Color Balance"], ["Ctrl/Cmd + L", "Levels"], ["Ctrl/Cmd + Y", "Podgląd CMYK"]),
              exercise("Mikroretusz portretu", "Popraw oczy, usta i kolor skóry, nie zmieniając kształtu twarzy.", "Oczy z zachowanym refleksem", "Usta bez przesadzonego nasycenia", "Spójny kolor skóry na całej twarzy")
            ]
          )
        ]
      }
    ],
    quiz: {
      title: "Quiz: retusz portretu",
      questions: [
        {
          q: "Na czym polega frequency separation?",
          options: ["Na dzieleniu obrazu na kolor i teksturę", "Na zwiększaniu rozdzielczości", "Na konwersji do CMYK", "Na usuwaniu tła"],
          answer: 0,
          explain: "Low frequency to kolor i miękkie przejścia, high frequency to detal. Wygładzasz kolor, zostawiając pory i strukturę skóry."
        },
        {
          q: "Jaki tryb mieszania stosuje się dla warstwy Dodge & Burn?",
          options: ["Multiply", "Screen", "Soft Light", "Color Dodge"],
          answer: 2,
          explain: "Warstwa 50% szarości w Soft Light jest neutralna, dopóki nie pomalujesz jej bielą lub czernią. To daje pełną kontrolę nad światłem."
        },
        {
          q: "Dlaczego używa się Decontaminate Colors w Select and Mask?",
          options: ["Aby wyostrzyć krawędzie", "Aby usunąć kolor tła z półprzezroczystych pikseli", "Aby zwiększyć kontrast", "Aby zapisać maskę"],
          answer: 1,
          explain: "Krawędzie po wycięciu często zawierają kolor starego tła. Decontaminate Colors neutralizuje te piksele i czyści obrys."
        },
        {
          q: "Jaki procent Flow jest bezpieczny dla delikatnego Dodge & Burn?",
          options: ["2–5%", "20–30%", "50%", "100%"],
          answer: 0,
          explain: "Niskie Flow pozwala budować światło stopniowo. Wysokie wartości wypalają skórę i niszczą teksturę."
        }
      ]
    }
  });

  c({
    id: "fotomontaz",
    path: "photoshop",
    title: "Fotomontaż i kompozycja",
    subtitle: "Z kilku zdjęć zbuduj jedną, wiarygodną scenę — od planu po finalny grading.",
    description: "Fotomontaż to nie wycinanie i wklejanie. To reżyseria światła, perspektywy i atmosfery. Nauczysz się planować kompozycję przed otwarciem Photoshopa i integrować elementy tak, żeby nikt nie zauważył szwu.",
    level: "Średni",
    hours: 4,
    palette: ["#9a7bff", "#ffb37a"],
    motif: "grid",
    outcomes: [
      "Zaplanujesz kompozycję z jasnym punktem skupienia.",
      "Dopasujesz światło, cień i perspektywę wielu zdjęć.",
      "Zintegrujesz elementy kolorem, atmosferą i ziarnem.",
      "Przeprowadzisz pełny projekt fotomontażu od briefu do eksportu."
    ],
    modules: [
      {
        title: "Plan i światło",
        lessons: [
          l("k-01", "Kompozycja przed Photoshopem", 11, 45,
            "Najlepszy fotomontaż zaczyna się na kartce, nie w warstwach.",
            [
              lead("Jeśli scena nie działa jako szkic, nie zadziała jako fotomontaż. Photoshop nie naprawi złego punktu skupienia, przypadkowego kadru ani braku hierarchii. Najpierw plan, potem piksele."),
              h("Punkt skupienia"),
              p("Każda scena potrzebuje jednego miejsca, w które oko wchodzi najpierw. Reszta ma je wspierać, nie konkurować. W fotomontażu najczęściej jest to postać lub źródło światła — nie oba naraz."),
              list(
                "Zasada trójpodziału to punkt wyjścia, nie religia. Ważniejsza jest równowaga mas.",
                "Ciemne obszary ciągną wzrok. Używaj ich, żeby prowadzić oko do centrum.",
                "Linie ukośne budują dynamikę; horyzont dzieli scenę na dwie opowieści.",
                "Zostaw „oddech” wokół głównego obiektu — tłok zabija czytelność."
              ),
              tip("Thumbnail przed wszystkim", "Zrób 5–10 miniatur o wymiarach 5 × 5 cm. Jeśli scena działa w takim rozmiarze, będzie działać wszędzie. To najtańszy test kompozycji."),
              warn("Nie zaczynaj od szukania zdjęć. Najpierw zdecyduj, co ma być w scenie, potem szukaj materiałów, które to zrealizują."),
              keys(["Ctrl/Cmd + N", "Nowy dokument"], ["C", "Crop"], ["R", "Rotate View"], ["Ctrl/Cmd + R", "Linijki"]),
              exercise("Pięć kadrów", "Narysuj pięć wersji tej samej sceny w formie miniatur. Wybierz jedną i uzasadnij wybór.", "Pięć różnych kadrów", "Zaznaczony punkt skupienia", "Krótkie uzasadnienie wyboru")
            ]
          ),
          l("k-02", "Światło, cień i perspektywa", 14, 50,
            "Elementy z różnych zdjęć muszą uwierzyć, że były w tym samym miejscu.",
            [
              lead("Najczęstszy błąd w fotomontażu: każde zdjęcie ma własne światło. Słońce z lewej na jednym obiekcie, z prawej na drugim, inne cienie, inna temperatura. Widz nie wie dlaczego, ale czuje, że coś nie gra."),
              h("Jeden kierunek światła"),
              p("Wybierz kierunek i wysokość światła dla całej sceny i zapisz je. Dopiero potem dopasuj każdy element: rozjaśnij strony odwrócone od światła, przyciemnij te zwrócone, dodaj cień kontaktowy w miejscu styku z podłożem."),
              steps(
                "Ustal kierunek światła i zaznacz go na szkicu strzałką.",
                "Dla każdego elementu sprawdź, skąd pada światło na oryginalnym zdjęciu.",
                "Obróć lub odbij element, jeśli światło jest sprzeczne — albo odejdź od tego zdjęcia.",
                "Dodaj cień kontaktowy i cień rzucany zgodnie z kierunkiem światła.",
                "Sprawdź czarno-białą wersję — sprzeczności świetlne widać najlepiej w skali szarości."
              ),
              tip("Cień kontaktowy robi cuda", "Cienka, ciemna linia pod stopami lub przedmiotem „przykleja” go do podłoża. Bez niej obiekt zawsze wygląda jak wycięty i wklejony."),
              warn("Nie używaj jednego globalnego cienia dla wszystkich elementów. Perspektywa i odległość zmieniają długość i miękkość cienia."),
              keys(["Shift + F6", "Feather"], ["Ctrl/Cmd + T", "Transformacja"], ["Alt + przeciągnij", "Duplikuj"], ["Ctrl/Cmd + Alt + G", "Utwórz clipping mask"]),
              exercise("Jeden kierunek", "Połącz trzy zdjęcia tak, by wszystkie miały spójne światło.", "Zaznaczony kierunek światła", "Cienie kontaktowe", "Sprawdzenie w skali szarości")
            ]
          ),
          l("k-03", "Integracja kolorem i atmosferą", 15, 50,
            "Ostatnie 20% pracy odpowiada za to, czy scena wygląda jak jedna fotografia.",
            [
              lead("Nawet idealnie wycięte elementy nie będą pasować, jeśli każde ma inną temperaturę, kontrast i ziarno. Integracja to proces sprowadzania wszystkich warstw do wspólnego świata."),
              h("Cztery warstwy integracji"),
              list(
                "Kolor — wspólny grading na górze stosu, ograniczony maskami.",
                "Atmosfera — mgła, dym, światło wolumetryczne, które przechodzi przez całą scenę.",
                "Ziarno — jedno ziarno na końcu jednoczy różne źródła.",
                "Głębia — rozmycie tła, odjęcie kontrastu i nasycenia w dali."
              ),
              steps(
                "Dodaj warstwę Color Lookup lub Gradient Map na górze i ustaw ją na 20–40%.",
                "Dodaj mgłę: nowa warstwa, jasny kolor, miękki pędzel, Blend Mode Screen, niskie krycie.",
                "Zastosuj Camera Raw Filter na całej grupie: ziarno 2–4%, delikatny split toning.",
                "Sprawdź scenę na małym rozmiarze i w skali szarości."
              ),
              tip("Grading na końcu, ale nie przypadkiem", "Wybierz jeden nastrój — ciepły zachód, chłodny poranek, mroczny wieczór — i konsekwentnie go buduj. Różne kolory w różnych częściach sceny to najczęstszy powód „sztuczności”."),
              warn("Nie dodawaj ziarna przed retuszem. Ziarno to warstwa wykończeniowa. Jeśli dodasz je wcześniej, każda kolejna korekta je wzmocni i obraz zaszumi."),
              keys(["Ctrl/Cmd + Alt + Shift + E", "Scal kopię"], ["Ctrl/Cmd + Shift + A", "Camera Raw Filter"], ["Ctrl/Cmd + Alt + G", "Clipping Mask"], ["Ctrl/Cmd + Y", "Skala szarości"]),
              exercise("Unified look", "Połącz trzy zdjęcia i spraw, by wyglądały jak jedno.", "Wspólny grading", "Mgła lub światło wolumetryczne", "Ziarno na końcu")
            ]
          ),
          l("k-04", "Case study: miasto nad chmurami", 18, 55,
            "Pełny projekt krok po kroku — od briefu i moodboardu do eksportu.",
            [
              lead("Brief: „Miasto unoszące się nad morzem chmur, tuż przed burzą”. Cel: plakat do fikcyjnego festiwalu muzyki ambient. Format 2:3, pion, dużo miejsca na typografię u góry."),
              h("Przygotowanie"),
              p("Zbieramy: zdjęcie miasta z lotu ptaka, chmury burzowe, fragment klifu, teksturę mgły iziarno. Każde zdjęcie sprawdzamy pod kątem kierunku światła i perspektywy. Odrzucamy wszystko, czego nie da się pogodzić."),
              steps(
                "Komponujemy tło: niebo i chmury jako baza, horyzont na 1/3 wysokości.",
                "Wycinamy miasto i osadzamy je na chmurach, dodając cień kontaktowy i mgłę u podstaw.",
                "Dodajemy drugi plan: klify po bokach, lekko rozmyte i odbarwione.",
                "Budujemy światło: ciepły refleks od strony słońca, chłodne cienie po przeciwnej.",
                "Dodajemy atmosferę: pasma mgły przechodzące przed miastem i za nim.",
                "Grading: chłodne błękity, ciepły akcent słońca, ziarno 3%.",
                "Zostawiamy górną część kadru spokojną pod typografię."
              ),
              tip("Pracuj w grupach", "Miasto, chmury, atmosfera, korekty — każda grupa osobno. Kiedy klient poprosi o „więcej dramatu”, wyłączasz jedną grupę i widzisz dokładnie, co odpowiada za efekt."),
              warn("Nie przesadź z detalem. Plakat oglądany z 2 metrów nie potrzebuje ostrych okien w każdym budynku. Najważniejsza jest sylwetka i nastrój."),
              keys(["Ctrl/Cmd + G", "Grupuj"], ["Ctrl/Cmd + '", "Siatka"], ["Ctrl/Cmd + Alt + Shift + E", "Scal kopię"], ["Ctrl/Cmd + Alt + S", "Zapisz kopię"]),
              exercise("Własna wersja plakatu", "Zbuduj scenę według briefu, używając własnych zdjęć.", "Kompozycja z miejscem na typografię", "Spójne światło i atmosfera", "Eksport 2:3 w 300 ppi")
            ]
          )
        ]
      }
    ],
    quiz: {
      title: "Quiz: fotomontaż",
      questions: [
        {
          q: "Co jest najważniejsze przy łączeniu zdjęć w jedną scenę?",
          options: ["Ta sama rozdzielczość", "Spójny kierunek światła", "Ten sam aparat", "Ta sama liczba warstw"],
          answer: 1,
          explain: "Światło jest najważniejsze. Nawet idealnie wycięty obiekt będzie wyglądał obco, jeśli światło pada z innego kierunku niż w reszcie sceny."
        },
        {
          q: "Do czego służy cień kontaktowy?",
          options: ["Do rozjaśnienia obrazu", "Do „przyklejenia” obiektu do podłoża", "Do usuwania tła", "Do zmiany perspektywy"],
          answer: 1,
          explain: "Cień kontaktowy to ciemna linia w miejscu styku obiektu z podłożem. Bez niego obiekt wygląda jak naklejka."
        },
        {
          q: "Kiedy dodajesz ziarno do fotomontażu?",
          options: ["Na początku", "Po wycięciu", "Na końcu, po gradingu", "Przed retuszem"],
          answer: 2,
          explain: "Ziarno to warstwa wykończeniowa. Dodane wcześniej zostanie wzmocnione przez kolejne korekty i zaszumi obraz."
        },
        {
          q: "Co daje ograniczenie kontrastu i nasycenia w dali?",
          options: ["Efekt HDR", "Głębię i perspektywę atmosferyczną", "Wyostrzenie", "Zmianę formatu"],
          answer: 1,
          explain: "Perspektywa atmosferyczna polega na tym, że dalsze obiekty są jaśniejsze, mniej kontrastowe i mniej nasycone. To naturalny mechanizm głębi."
        }
      ]
    }
  });

  c({
    id: "kolor",
    path: "photoshop",
    title: "Kolor i color grading",
    subtitle: "Od technicznej poprawności do świadomego nastroju. Kolor jako narzędzie narracji.",
    description: "Nauczysz się czytać histogram, budować krzywe i podejmować decyzje kolorystyczne, które wzmacniają historię. Kurs dla osób, które chcą przestać używać przypadkowych presetów.",
    level: "Zaawansowany",
    hours: 4,
    palette: ["#ffb37a", "#5b7cfa"],
    motif: "rings",
    outcomes: [
      "Zrozumiesz relacje barwne i temperaturę w praktyce.",
      "Zbudujesz własne krzywe tonalne i profile.",
      "Wykorzystasz Camera Raw jako centrum korekcji.",
      "Stworzysz spójny look dla całej serii zdjęć."
    ],
    modules: [
      {
        title: "Język koloru",
        lessons: [
          l("c-01", "Kolor, który opowiada", 12, 50,
            "Teoria koloru bez akademickiego wstępu — tylko to, co przekłada się na decyzje w pliku.",
            [
              lead("Kolor nie jest dekoracją. Jest informacją: mówi, gdzie jest światło, jaka jest pora dnia, co czuje bohater. Zanim przesuniesz suwak, musisz wiedzieć, jaką historię chcesz opowiedzieć."),
              h("Trzy wymiary koloru"),
              p("Hue to odcień, saturation to nasycenie, lightness to jasność. Wiele osób myli nasycenie z jasnością — dlatego zdjęcia stają się „kwaśne”, zamiast żywe. Zmieniaj jasność, żeby budować formę; nasycenie to przyprawa."),
              list(
                "Ciepłe barwy wysuwają się do przodu, chłodne cofają w głąb.",
                "Komplementarne kontrasty przyciągają wzrok — używaj ich punktowo.",
                "Analogiczne palety budują harmonię, ale mogą być nudne bez akcentu.",
                "Skóra ma zawsze jakąś temperaturę — nie traktuj jej jak zwykłego koloru."
              ),
              tip("Paleta z natury", "Zanim zaczniesz grading, wyciągnij 5 kolorów ze zdjęcia referencyjnego i zapisz je jako próbki. To najszybszy sposób, żeby uzyskać spójny look bez kopiowania presetu."),
              warn("Nie podnoś saturacji globalnie, żeby „ożywić” zdjęcie. Zwykle problemem jest płaski kontrast, nie brak koloru."),
              demo("color"),
              keys(["Ctrl/Cmd + U", "Hue/Saturation"], ["Ctrl/Cmd + B", "Color Balance"], ["Ctrl/Cmd + M", "Curves"], ["Ctrl/Cmd + L", "Levels"]),
              exercise("Analiza palety", "Wybierz trzy zdjęcia o różnych nastrojach i wypisz ich palety.", "Pięć kolorów na zdjęcie", "Nazwany nastrój", "Wniosek: co buduje klimat")
            ]
          ),
          l("c-02", "Curves — precyzja tonalna", 15, 55,
            "Najpotężniejsze narzędzie kolorystyczne w Photoshopie. Naucz się go czytać, nie zgadywać.",
            [
              lead("Curves łączy w sobie poziomy, kontrast i balans kolorów. Większość osób przesuwa środek i liczy na cud. Tymczasem każdy punkt na krzywej ma znaczenie — od czerni po światła."),
              h("Anatomia krzywej"),
              p("Oś pozioma to wartości wejściowe, pionowa wyjściowe. Punkt w lewym dolnym to cienie, w prawym górnym światła. Uniesienie lewego punktu rozjaśnia czerń, obniżenie prawego przycina biel. Punkt środkowy zmienia jasność półcieni."),
              steps(
                "Dodaj warstwę Curves. Zacznij od punktu zaczepienia w 1/4 i 3/4 zakresu.",
                "Zbuduj kontrast es-ką: lekkie przyciemnienie cieni, delikatne rozjaśnienie świateł.",
                "Przejdź do kanału Red, Green i Blue — osobne krzywe to split toning.",
                "Ogranicz korektę maską, jeśli dotyczy tylko fragmentu sceny.",
                "Sprawdź histogram — unikaj ucięcia świateł i czerni."
              ),
              tip("Punkt neutralny", "W Curves możesz kliknąć próbkę i znaleźć miejsce, które powinno być neutralne. To najszybszy sposób na usunięcie castu koloru."),
              warn("Nie podnoś czerni powyżej 20–25% w zdjęciach, które mają wyglądać naturalnie. „Matowy” look jest modny, ale łatwo przesadzić i stracić głębię."),
              demo("levels"),
              keys(["Ctrl/Cmd + M", "Curves"], ["Alt + klik na Auto", "Opcje Auto"], ["Shift + klik", "Punkt na krzywej"], ["Ctrl/Cmd + klik", "Punkt na obrazie"]),
              exercise("Krzywa es", "Zbuduj kontrast zdjęcia wyłącznie krzywą, bez Levels i Brightness.", "Krzywa es w RGB", "Osobna korekta cieni i świateł", "Brak uciętych świateł")
            ]
          ),
          l("c-03", "Camera Raw jako centrum dowodzenia", 14, 50,
            "Dlaczego większość korekcji powinna dziać się poza głównym oknem Photoshopa.",
            [
              lead("Camera Raw to nie tylko wtyczka do RAW-ów. To pełnoprawne środowisko korekcji, które działa też na JPEG-i i warstwy. Dzięki temu możesz wracać do każdej decyzji bez utraty jakości."),
              h("Panel, który robi najwięcej"),
              p("Exposure, Contrast, Highlights, Shadows, Whites, Blacks — sześć suwaków, które odpowiadają za 80% wyglądu zdjęcia. Naucz się ich kolejności: najpierw ekspozycja, potem odzyskiwanie detali, na końcu kontrast i kolor."),
              list(
                "Profile — punkt wyjścia dla całego looku. Adobe Color, Neutral, Flat.",
                "Texture i Clarity — lokalny kontrast; nie używaj obu naraz.",
                "Dehaze — potrafi uratować mgłę, ale łatwo przesadzić.",
                "Color Mixer — precyzyjne zmiany pojedynczych barw.",
                "Grain i Vignette — wykończenie, nie ratunek."
              ),
              tip("Smart Filter na warstwie", "Zastosuj Camera Raw jako Smart Filter na obiekcie inteligentnym. Wracasz do wszystkich suwaków po tygodniu i zmieniasz decyzje bez utraty jakości."),
              warn("Dehaze to nie magiczny przycisk. Podnosi kontrast i nasycenie w sposób, który szybko staje się nienaturalny. Używaj go z maską i w małych dawkach."),
              keys(["Ctrl/Cmd + Shift + A", "Camera Raw"], ["Ctrl/Cmd + Alt + Shift + E", "Scal kopię"], ["Ctrl/Cmd + J", "Duplikuj"], ["Ctrl/Cmd + 0", "Dopasuj"]),
              exercise("Jeden plik, trzy nastroje", "Z tego samego RAW-a zrób trzy wersje: neutralną, ciepłą i chłodną.", "Trzy zapisane wersje", "Spójna ekspozycja", "Notatka o różnicach")
            ]
          ),
          l("c-04", "Look development", 15, 55,
            "Od poprawności do stylu: jak zbudować powtarzalny look, który klient rozpozna.",
            [
              lead("Look development to proces projektowania wyglądu, a nie przeklikiwania presetów. Najpierw decydujesz, co ma czuć odbiorca, potem dobierasz narzędzia. Efekt musi być powtarzalny na całej serii."),
              h("Przepis na look"),
              steps(
                "Zdefiniuj nastrój jednym zdaniem: „chłodny, kinowy, lekko wyblakły”.",
                "Wybierz paletę: dwa kolory dominujące i jeden akcent.",
                "Zbuduj bazę korekcyjną: ekspozycja, kontrast, balans bieli.",
                "Dodaj split toning: chłodne cienie, ciepłe światła (lub odwrotnie).",
                "Dodaj wykończenie: ziarno, winieta, delikatna aberracja.",
                "Zapisz wszystko jako preset lub grupę warstw i przetestuj na trzech różnych zdjęciach."
              ),
              tip("Testuj na skrajnych przypadkach", "Preset, który działa na jednym zdjęciu, często psuje inne. Sprawdź go na porcie, pejzażu i zdjęciu nocnym. Dopiero wtedy jest gotowy."),
              warn("Nie sprzedawaj klientowi „presetu”. Sprzedajesz spójny kierunek wizualny. Preset to tylko narzędzie, nie produkt."),
              keys(["Ctrl/Cmd + Shift + S", "Zapisz jako"], ["Ctrl/Cmd + Alt + Shift + E", "Scal kopię"], ["Ctrl/Cmd + Alt + S", "Zapisz kopię"], ["Alt + klik na warstwę", "Izoluj"]),
              exercise("Zbuduj własny look", "Stwórz grupę korekcyjną i przetestuj ją na trzech różnych zdjęciach.", "Nazwany look", "Trzy testy", "Zapisana grupa warstw")
            ]
          )
        ]
      }
    ],
    quiz: {
      title: "Quiz: kolor i grading",
      questions: [
        {
          q: "Co robi punkt środkowy na krzywej RGB?",
          options: ["Zmienia jasność półcieni", "Przycina biel", "Zmienia tylko czerwień", "Nic nie robi"],
          answer: 0,
          explain: "Środek krzywej odpowiada półcieniom. Delikatne podniesienie lub obniżenie zmienia jasność obrazu bez ruszania skrajnych wartości."
        },
        {
          q: "Który parametr Camera Raw najbardziej podnosi lokalny kontrast?",
          options: ["Exposure", "Clarity", "Saturation", "Vignette"],
          answer: 1,
          explain: "Clarity wzmacnia lokalny kontrast w półcieniach. Texture działa subtelniej na detalach; nie należy łączyć obu na maksimum."
        },
        {
          q: "Do czego służy split toning?",
          options: ["Do wyostrzania", "Do nadania różnych odcieni cieniom i światłom", "Do usuwania szumu", "Do kadrowania"],
          answer: 1,
          explain: "Split toning pozwala niezależnie zabarwić cienie i światła, co buduje kinowy nastrój i spójność kolorystyczną."
        },
        {
          q: "Dlaczego nie należy globalnie podnosić saturacji?",
          options: ["Zwiększa rozmiar pliku", "Może tworzyć „kwaśne” kolory i niszczyć naturalność", "Zmienia profil koloru", "Wyłącza maski"],
          answer: 1,
          explain: "Globalna saturacja wzmacnia też kolory, które powinny pozostać neutralne. Lepiej pracować selektywnie i budować kontrast tonalny."
        }
      ]
    }
  });
})();
