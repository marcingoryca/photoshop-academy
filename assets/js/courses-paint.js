/* Ścieżka 02 — Digital Painting */
(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.WD;

  c({
    id: "malowanie",
    path: "painting",
    title: "Digital Painting: fundamenty",
    subtitle: "Wartość, forma i kolor — język malarza, zanim sięgniesz po detal.",
    description: "Kurs dla osób, które chcą malować, a nie tylko kolorować. Zaczynamy od warsztatu i nawyków, przez czytelność wartości, po pierwsze pełne studium. Bez kopiowania cudzych pędzli i bez magicznych presetów.",
    level: "Średni",
    hours: 5.5,
    palette: ["#ffb37a", "#9a7bff"],
    motif: "brush",
    outcomes: [
      "Ustawisz tablet, pędzle i płótno pod świadomą pracę.",
      "Zbudujesz obraz od wartości, nie od konturu.",
      "Zrozumiesz, jak światło opisuje formę.",
      "Posługujesz się kolorem i temperaturą w malowaniu.",
      "Namalujesz pełne studium martwej natury."
    ],
    modules: [
      {
        title: "Warsztat",
        lessons: [
          l("p-01", "Warsztat malarza cyfrowego", 12, 50,
            "Tablet, pędzel i płótno — trzy decyzje, które wpływają na wszystko, co potem namalujesz.",
            [
              lead("Digital painting nie zaczyna się od pędzla. Zaczyna się od warsztatu: ciśnienia, rozmiaru płótna, ustawień pędzla i nawyku pracy na warstwach. Zły warsztat sprawia, że każda kreska wymaga poprawki."),
              h("Tablet i ciśnienie"),
              p("Włącz Pressure for Size i Pressure for Opacity w panelu Brush Settings. Krzywa ciśnienia powinna być łagodna — zbyt agresywna końcówka daje efekt „skoków”. Jeśli tablet ma problem z rozpoznawaniem lekkiego nacisku, zwiększ minimalny rozmiar pędzla."),
              list(
                "Płótno: minimum 3000 px na dłuższym boku, 300 ppi, sRGB.",
                "Pędzel podstawowy: twardy, okrągły, z ciśnieniem na rozmiar i krycie.",
                "Pędzel do blendowania: miękki, niski Flow, bez ciśnienia na opacity.",
                "Gumka: osobny skrót, nigdy nie używaj jej jako pędzla do korekt."
              ),
              demo("brush"),
              tip("Dwa pędzle wystarczą", "Większość profesjonalnych ilustracji powstaje dwoma–trzema pędzlami. Zamiast kolekcjonować setki, opanuj jeden twardy i jeden miękki. Reszta to kwestia kontroli nacisku."),
              warn("Nie pracuj na jednej warstwie „bo tak jest prościej”. Osobne warstwy dla szkicu, blokowania, światła i detalu pozwalają wracać do decyzji bez zamalowywania wszystkiego."),
              keys(["B", "Pędzel"], ["E", "Gumka"], ["[ / ]", "Rozmiar"], ["Shift + [ / ]", "Twardość"], ["Alt + klik", "Pobierz kolor"]),
              exercise("Test pędzla", "Namaluj gradient od czerni do bieli i serię kresek o różnym nacisku.", "Gładki gradient bez pasów", "Kreski od cienkiej do grubej", "Zapisany własny pędzel")
            ]
          ),
          l("p-02", "Value first — czytelność formy", 14, 50,
            "Zanim dodasz kolor, obraz musi działać w czerni i bieli.",
            [
              lead("Wartość (value) to jasność. Jeśli obraz nie działa w skali szarości, kolor go nie uratuje. Większość początkujących zaczyna od koloru i konturu — malarze zaczynają od plam światła i cienia."),
              h("Notan i trzy wartości"),
              p("Notan to japońska koncepcja kontrastu światła i cienia. Ogranicz obraz do trzech wartości: ciemnej, średniej i jasnej. Jeśli scena jest czytelna przy trzech, będzie czytelna przy trzydziestu."),
              steps(
                "Zrób miniaturę 5 × 5 cm w trzech wartościach.",
                "Zmruż oczy lub rozmyj obraz — sprawdź, czy główne masy nadal się czytają.",
                "Ustaw najciemniejszy i najjaśniejszy punkt sceny, resztę dopasuj.",
                "Dopiero teraz dodaj kolor, zachowując relacje jasności."
              ),
              tip("Test kciuka", "Zmniejsz obraz do rozmiaru kciuka. Jeśli nadal wiesz, co przedstawia, kompozycja jest mocna. Jeśli nie — problem jest w masach, nie w detalu."),
              warn("Nie zaczynaj od rysowania konturów. Kontur to iluzja; forma powstaje z różnicy wartości. Malowanie konturu prowadzi do „kolorowanki”."),
              keys(["Ctrl/Cmd + Y", "Skala szarości"], ["Ctrl/Cmd + Shift + U", "Desaturate"], ["Ctrl/Cmd + L", "Levels"], ["Tab", "Ukryj panele"]),
              exercise("Trzy wartości", "Namaluj prostą scenę trzema wartościami, bez konturu.", "Miniatura 5 × 5 cm", "Tylko trzy wartości", "Czytelna sylwetka po zmrużeniu oczu")
            ]
          ),
          l("p-03", "Światło i forma", 16, 55,
            "Jak światło opisuje bryłę — od terminatora po światło odbite.",
            [
              lead("Każda forma — kula, twarz, góra — podlega tym samym prawom światła. Jeśli zrozumiesz je na kuli, zrozumiesz je na wszystkim. To najważniejsza lekcja w malowaniu."),
              h("Anatomia światła na bryle"),
              list(
                "Light — obszar bezpośrednio oświetlony.",
                "Terminator — granica między światłem a cieniem; zwykle najbardziej miękka.",
                "Core shadow — najciemniejsza część cienia, tuż za terminator.",
                "Reflected light — światło odbite od podłoża; rozjaśnia cień od dołu.",
                "Cast shadow — cień rzucany na inne powierzchnie.",
                "Highlight — najmocniejszy punkt, zwykle spekulacja."
              ),
              steps(
                "Namaluj kulę na neutralnym tle, zaczynając od lokalnego koloru.",
                "Ustal kierunek światła i zaznacz terminator.",
                "Wzmocnij core shadow, dodaj reflected light po przeciwnej stronie.",
                "Dodaj cast shadow i sprawdź, czy kula siedzi na podłożu.",
                "Na koniec dodaj highlight — tylko jeśli powierzchnia jest błyszcząca."
              ),
              tip("Najpierw kula, potem twarz", "Nie ucz się anatomii światła na portretach. Kula, sześcian i cylinder dają pełne zrozumienie. Dopiero potem przenieś to na skomplikowane formy."),
              warn("Reflected light musi być ciemniejsze od światła głównego. Najczęstszy błąd początkujących to zbyt jasne światło odbite, które rozbija formę."),
              keys(["Alt + klik", "Próbka koloru"], ["X", "Zamień kolory"], ["Ctrl/Cmd + Alt + Z", "Cofnij"], ["Shift + Alt", "Pobierz kolor"]),
              exercise("Studium kuli", "Namaluj trzy kule oświetlone z różnych kierunków.", "Kula z twardym światłem", "Kula z miękkim światłem", "Kula z wyraźnym reflected light")
            ]
          ),
          l("p-04", "Kolor w malowaniu", 15, 50,
            "Kolor to temperatura i relacja, nie lista ładnych odcieni.",
            [
              lead("W malowaniu cyfrowym najłatwiej przesadzić z nasyceniem. Prawdziwe obrazy są bardziej stonowane, niż się wydaje — dopiero na tle neutralnym kolor nabiera siły."),
              h("Temperatura i relacje"),
              p("Każdy kolor można opisać jako cieplejszy lub chłodniejszy względem sąsiada. Ciepłe światło + chłodne cienie to klasyczna kombinacja. Ważniejsza od samego odcienia jest relacja między plamami."),
              list(
                "Nie używaj czystej czerni do cieni — mieszaj kolor z domieszką chłodu.",
                "Skóra: chłodne cienie, ciepłe półcienie, delikatne czerwienie w przejściach.",
                "Zieleń: dodaj żółć w światłach, błękit w cieniach.",
                "Ogranicz paletę do 4–6 kolorów i buduj wariacje."
              ),
              demo("color"),
              tip("Paleta ograniczona", "Wybierz trzy kolory bazowe i mieszaj je między sobą. Ograniczenie zmusza do myślenia o relacjach i daje spójność, której nie osiągniesz setką próbek."),
              warn("Nie mieszaj kolorów suwakiem Hue w kółko. To prowadzi do błota. Zmieniaj jasność i temperaturę w ramach jednej rodziny barwnej."),
              keys(["Ctrl/Cmd + U", "Hue/Saturation"], ["Alt + klik", "Próbka"], ["X", "Zamień"], ["D", "Domyślne kolory"]),
              exercise("Ograniczona paleta", "Namaluj scenę czterema kolorami, bez używania czerni.", "Cztery kolory bazowe", "Ciepłe światło / chłodny cień", "Brak czystej czerni w cieniach")
            ]
          ),
          l("p-05", "Studium martwej natury", 18, 60,
            "Pełny proces: od obserwacji, przez blokowanie, po wykończenie.",
            [
              lead("Martwa natura to najlepszy poligon. Nie ma wymówek o anatomii, ruchu czy fabule. Jest światło, forma i czas. Wykonasz pełne studium w pięciu etapach."),
              h("Etapy pracy"),
              steps(
                "Obserwacja i thumbnail — trzy małe wersje kompozycji, wybór jednej.",
                "Blokowanie — duże plamy wartości, bez detalu, pędzel 30–50 px.",
                "Forma — dopracowanie terminatorów, cieni i refleksów.",
                "Kolor — lokalne kolory i temperatura, zachowując wartości.",
                "Wykończenie — najostrzejsze detale w punkcie skupienia, reszta miękka."
              ),
              tip("Pracuj od ogółu do szczegółu", "Jeśli na etapie blokowania malujesz fakturę drewna, zatrzymaj się. Detal na złej formie to strata czasu. Najpierw masa, potem faktura."),
              warn("Nie kończ wszystkiego naraz. Wybierz jeden punkt skupienia i dopieszczaj go najmocniej. Oko potrzebuje miejsca odpoczynku."),
              keys(["Ctrl/Cmd + T", "Transformacja"], ["Ctrl/Cmd + J", "Duplikuj"], ["Alt + klik", "Próbka"], ["Ctrl/Cmd + Z", "Cofnij"]),
              exercise("Pełne studium", "Namaluj martwą naturę z 3–5 przedmiotów w jednym źródle światła.", "Thumbnail i wybór kompozycji", "Blokowanie wartości", "Punkt skupienia i wykończenie")
            ]
          )
        ]
      }
    ],
    quiz: {
      title: "Quiz: fundamenty malowania",
      questions: [
        {
          q: "Od czego zaczyna się dobrze namalowany obraz?",
          options: ["Od konturu", "Od wartości", "Od detalu", "Od tekstury"],
          answer: 1,
          explain: "Wartość buduje formę i czytelność. Kolor i detal dokładane są później. Test w skali szarości pokazuje, czy obraz działa."
        },
        {
          q: "Co to jest terminator w malowaniu światła?",
          options: ["Najciemniejszy punkt cienia", "Granica między światłem a cieniem", "Najjaśniejszy refleks", "Cień rzucany"],
          answer: 1,
          explain: "Terminator to strefa przejścia między obszarem oświetlonym a cieniem. Zwykle jest miękka i opisuje kształt formy."
        },
        {
          q: "Dlaczego nie należy używać czystej czerni w cieniach?",
          options: ["Jest zbyt jasna", "Odbiera cieniom kolor i głębię", "Nie da się jej zapisać", "Działa tylko w CMYK"],
          answer: 1,
          explain: "Czysta czerń spłaszcza cień. Dodanie chłodu lub koloru lokalnego sprawia, że cień żyje i wygląda naturalnie."
        },
        {
          q: "Co daje ograniczenie palety do 4–6 kolorów?",
          options: ["Spójność i lepsze relacje barwne", "Szybszy eksport", "Większą rozdzielczość", "Automatyczne cienie"],
          answer: 0,
          explain: "Ograniczona paleta zmusza do myślenia o relacjach i temperaturze, a obraz staje się spójny. Zbyt wiele kolorów prowadzi do chaosu."
        }
      ]
    }
  });

  c({
    id: "swiatlo",
    path: "painting",
    title: "Światło i materia",
    subtitle: "Kinowe światło, przekonujące materiały i głębia, która wciąga w scenę.",
    description: "Kurs dla ilustratorów, którzy chcą wyjść poza poprawne studium. Uczymy się reżyserować światło, malować metal, skórę, tkaninę i szkło oraz budować atmosferę, która opowiada historię.",
    level: "Zaawansowany",
    hours: 5,
    palette: ["#ffd08a", "#7ee0c3"],
    motif: "glow",
    outcomes: [
      "Zaprojektujesz oświetlenie sceny jak reżyser.",
      "Namalujesz przekonujące materiały o różnej fakturze.",
      "Zbudujesz głębię przez atmosferę i perspektywę.",
      "Przeprowadzisz pełną scenę fantasy od szkicu do renderu."
    ],
    modules: [
      {
        title: "Reżyseria światła",
        lessons: [
          l("p-06", "Światło kinowe", 16, 60,
            "Key, fill, rim — trzy światła, które budują nastrój i oddzielają bohatera od tła.",
            [
              lead("W filmie światło nie służy do oświetlania. Służy do opowiadania. Trzy źródła — główne, wypełniające i kontrowe — wystarczą, by zbudować dramat, intymność albo grozę."),
              h("Trzy role światła"),
              list(
                "Key light — główne źródło, definiuje kierunek i formę. Zwykle najjaśniejsze.",
                "Fill light — wypełnia cienie, ale nie odbiera im charakteru. Często chłodniejszy.",
                "Rim light — oddziela sylwetkę od tła, buduje głębię i „kinowy” efekt.",
                "Practical — źródło widoczne w kadrze (lampa, ogień), motywuje resztę światła."
              ),
              steps(
                "Wybierz punkt, w którym znajduje się key light, i uzasadnij go w scenie.",
                "Ustaw fill o 2–3 stopnie ciemniejszy i po przeciwnej stronie.",
                "Dodaj rim light na krawędzi sylwetki — cienki, jasny pas.",
                "Sprawdź, czy wszystkie cienie mają spójny kierunek.",
                "Dodaj practical tylko wtedy, gdy pomaga opowiedzieć historię."
              ),
              tip("Motivated light", "Każde światło powinno mieć źródło w scenie — okno, ogień, księżyc. Widz nie musi go widzieć, ale musi czuć, że istnieje. To różnica między „ładnym” a wiarygodnym."),
              warn("Nie oświetlaj wszystkiego równomiernie. Ciemność jest równie ważna jak światło. Jeśli nie ma cienia, nie ma formy."),
              keys(["B", "Pędzel"], ["Alt + klik", "Próbka"], ["Ctrl/Cmd + Y", "Szarość"], ["Ctrl/Cmd + U", "Kolor"]),
              exercise("Trzy światła", "Namaluj portret z wyraźnym key, fill i rim light.", "Trzy różne temperatury światła", "Spójny kierunek cieni", "Rim light oddzielający sylwetkę")
            ]
          ),
          l("p-07", "Materiały: metal, skóra, tkanina, szkło", 17, 60,
            "Materiał to nie tekstura. To sposób, w jaki powierzchnia reaguje na światło.",
            [
              lead("Początkujący malują „metal” przez dodanie ostrych błysków. Tymczasem metal charakteryzuje się przede wszystkim odbiciami otoczenia, a nie własnym kolorem. Każdy materiał ma inną odpowiedź na światło."),
              h("Cztery charaktery"),
              list(
                "Metal — wysokie odbicia, ostre kontrasty, kolor pochodzi z otoczenia.",
                "Skóra — miękka spekulacja, podpowierzchniowe rozproszenie (czerwień w przejściach).",
                "Tkanina — matowa, rozproszona, detal faktury ważniejszy od błysku.",
                "Szkło — przezroczystość, załamanie, wyraźne odbicia i cień rzucany."
              ),
              steps(
                "Ustal, czy materiał jest błyszczący czy matowy.",
                "Namaluj bazowy kolor i formę bez tekstury.",
                "Dodaj odbicia i spekulację zgodnie z kierunkiem światła.",
                "Dodaj mikrofrakcję dopiero na końcu, w punkcie skupienia.",
                "Sprawdź, czy materiał czyta się w małym rozmiarze."
              ),
              tip("Odbicia mówią prawdę", "Metal odbija to, co go otacza. Jeśli malujesz złoty miecz w lesie, jego powierzchnia powinna mieć zielone refleksy. To natychmiast dodaje wiarygodności."),
              warn("Nie używaj jednej tekstury na wszystko. Faktura to dodatek; najpierw musi działać forma i światło."),
              keys(["B", "Pędzel"], ["S", "Clone"], ["Ctrl/Cmd + Alt + Z", "Cofnij"], ["Alt + klik", "Próbka"]),
              exercise("Cztery studia", "Namaluj cztery małe kule: metal, skórę, tkaninę i szkło.", "Cztery różne odpowiedzi na światło", "Wspólne źródło światła", "Czytelność bez tekstury")
            ]
          ),
          l("p-08", "Atmosfera i głębia", 15, 55,
            "Powietrze jest niewidoczne, dopóki nie zacznie opowiadać o odległości.",
            [
              lead("Perspektywa atmosferyczna to jeden z najprostszych sposobów na głębię: im dalej, tym jaśniej, mniej kontrastowo i bardziej chłodno. Mgła, kurz i światło wolumetryczne wzmacniają ten efekt."),
              h("Trzy narzędzia głębi"),
              list(
                "Perspektywa atmosferyczna — rozjaśnienie i odbarwienie dali.",
                "Mgła — warstwy półprzezroczystego powietrza między planami.",
                "Światło wolumetryczne — widoczne promienie, które ujawniają objętość powietrza."
              ),
              steps(
                "Podziel scenę na trzy plany: pierwszy, średni, daleki.",
                "Zmniejsz kontrast i nasycenie w każdym kolejnym planie.",
                "Dodaj warstwę mgły między planami, używając miękkiego pędzla i Screen.",
                "Dodaj promienie światła tylko tam, gdzie jest ich źródło.",
                "Sprawdź, czy pierwszy plan nadal przyciąga wzrok."
              ),
              tip("Mgła nie jest szara", "Kolor mgły zależy od światła. O świcie jest różowa, w nocy niebieska, w lesie zielonkawa. Dobierz ją do palety sceny."),
              warn("Za dużo mgły zabija kontrast i głębię. Warstwy powinny być subtelne — lepiej trzy cienkie niż jedna gęsta."),
              keys(["B", "Pędzel"], ["Ctrl/Cmd + Alt + G", "Clipping"], ["Ctrl/Cmd + Shift + A", "Camera Raw"], ["Ctrl/Cmd + Y", "Szarość"]),
              exercise("Trzy plany", "Zbuduj pejzaż z wyraźnymi trzema planami i mgłą.", "Różny kontrast w planach", "Mgła z kolorem światła", "Czytelny pierwszy plan")
            ]
          ),
          l("p-09", "Case study: scena fantasy", 20, 65,
            "Pełny projekt: zamek na klifie, burza, samotny wędrowiec. Od briefu do finalnego renderu.",
            [
              lead("Brief: „Samotny wędrowiec dociera do zamku na klifie, gdy nadciąga burza”. Format poziomy, bohater mały, scena monumentalna. Cel: key art do gry fantasy."),
              h("Proces"),
              steps(
                "Thumbnaile: dziesięć miniatur, wybór trzech, dopracowanie jednej.",
                "Value block: niebo, klif, zamek, postać — cztery masy o różnych jasnościach.",
                "Perspektywa: linia horyzontu, zbiegi klifu, skala zamku.",
                "Światło: zimne światło burzy z tyłu, ciepły akcent okna zamku.",
                "Atmosfera: deszcz, mgła, chmury, promienie przebijające się przez chmury.",
                "Detal: zamek, postać, trawa na klifie — tylko w punktach skupienia.",
                "Grading i wykończenie: kontrast, ziarno, winieta."
              ),
              tip("Bohater jako skala", "Mała postać na tle ogromnej scenerii opowiada o samotności i skali świata. Umieść ją na przecięciu linii prowadzących, ale nie w centrum — niech scena ją przytłacza."),
              warn("Nie maluj każdej cegły zamku. Z odległości liczy się sylwetka i światło. Detal w miejscu, którego nikt nie ogląda, to stracony czas."),
              keys(["Ctrl/Cmd + R", "Linijki"], ["Ctrl/Cmd + T", "Transformacja"], ["Ctrl/Cmd + Alt + Shift + E", "Scal kopię"], ["Tab", "Ukryj panele"]),
              exercise("Własna scena", "Zbuduj scenę fantasy według briefu, z jednym punktem skupienia.", "Dziesięć miniatur", "Trzy plany i atmosfera", "Postać jako element skali")
            ]
          )
        ]
      }
    ],
    quiz: {
      title: "Quiz: światło i materia",
      questions: [
        {
          q: "Do czego służy rim light?",
          options: ["Do wypełnienia cieni", "Do oddzielenia sylwetki od tła", "Do zmiany koloru skóry", "Do wyostrzenia"],
          answer: 1,
          explain: "Rim light to jasny pas na krawędzi sylwetki. Oddziela bohatera od tła i buduje kinową głębię."
        },
        {
          q: "Co najbardziej charakteryzuje metal?",
          options: ["Matowa powierzchnia", "Odbicia otoczenia i ostre kontrasty", "Brak highlightów", "Czysty kolor lokalny"],
          answer: 1,
          explain: "Metal prawie nie ma własnego koloru — odbija otoczenie. Wysokie kontrasty i wyraźne odbicia są kluczowe."
        },
        {
          q: "Jak działa perspektywa atmosferyczna?",
          options: ["Dodaje kontrast w dali", "Rozjaśnia i odbarwia dalsze plany", "Wyostrza tło", "Usuwa mgłę"],
          answer: 1,
          explain: "Im dalej, tym więcej powietrza między obserwatorem a obiektem. Dlatego dalsze plany są jaśniejsze, mniej kontrastowe i chłodniejsze."
        },
        {
          q: "Dlaczego światło powinno być „motivated”?",
          options: ["Żeby było jaśniejsze", "Żeby miało źródło w scenie i było wiarygodne", "Żeby było tańsze", "Żeby zwiększyć nasycenie"],
          answer: 1,
          explain: "Motivated light ma wiarygodne źródło w świecie sceny — okno, ogień, księżyc. Widz nie musi go widzieć, ale czuje, że istnieje."
        }
      ]
    }
  });

  c({
    id: "postac",
    path: "painting",
    title: "Postać: anatomia i ekspresja",
    subtitle: "Głowa, ręce, gest — postać, która wygląda jak ktoś, a nie jak manekin.",
    description: "Anatomia w malowaniu nie polega na rysowaniu mięśni. Polega na zrozumieniu proporcji, ciężaru i gestu. Pracujemy od konstrukcji głowy, przez ręce, po ekspresję i portfolio concept art.",
    level: "Zaawansowany",
    hours: 4.5,
    palette: ["#f2a3c0", "#9a7bff"],
    motif: "rings",
    outcomes: [
      "Zbudujesz głowę według proporcji, nie przypadku.",
      "Namalujesz ręce i gest z ciężarem.",
      "Zbudujesz ekspresję i historię w sylwetce.",
      "Przygotujesz concept art do portfolio."
    ],
    modules: [
      {
        title: "Konstrukcja",
        lessons: [
          l("p-10", "Proporcje głowy i twarzy", 15, 55,
            "Metoda Loomisa i płaszczyzny — konstrukcja, która działa pod każdym kątem.",
            [
              lead("Twarz nie jest zbiorem oczu, nosa i ust. To bryła: kula czaszki, klin żuchwy i płaszczyzny, na które pada światło. Jeśli konstrukcja jest poprawna, podobieństwo pojawia się samo."),
              h("Metoda Loomisa"),
              p("Zacznij od kuli, podziel ją na pół, dodaj klin żuchwy i siatkę proporcji. Oczy leżą na linii środkowej, nos w połowie między oczami a brodą, usta w jednej trzeciej tej odległości. To szkielet, który można obracać."),
              steps(
                "Narysuj kulę i zaznacz linię środkową twarzy.",
                "Dodaj klin żuchwy i podział na trzy równe części: czoło, nos, broda.",
                "Rozmieść oczy, nos i usta na siatce.",
                "Zbuduj płaszczyzny: czoło, policzki, oczodoły, żuchwa.",
                "Dopiero teraz szukaj podobieństwa i detalu."
              ),
              tip("Rysuj z różnych kątów", "Ta sama głowa w trzech ujęciach — profil, 3/4, przód. Jeśli konstrukcja działa we wszystkich, możesz malować dowolną pozę."),
              warn("Nie kopiuj konturu zdjęcia. Nauczysz się jednej twarzy i jednego kąta. Konstrukcja pozwala rysować z wyobraźni."),
              keys(["B", "Pędzel"], ["Ctrl/Cmd + T", "Transformacja"], ["Alt + klik", "Próbka"], ["Ctrl/Cmd + Shift + N", "Nowa warstwa"]),
              exercise("Głowa w trzech ujęciach", "Zbuduj tę samą głowę w profilu, 3/4 i przodzie.", "Widoczna konstrukcja", "Spójne proporcje", "Płaszczyzny światła")
            ]
          ),
          l("p-11", "Ręce, gest i anatomia", 14, 55,
            "Ręce mówią więcej niż twarz. Naucz się je budować, nie rysować.",
            [
              lead("Ręce są trudne, bo mają najwięcej stawów i najmniej marginesu błędu. Ale można je uprościć do brył: dłoń to klin, palce to walce, kciuk to osobny walec pod kątem. Reszta to światło."),
              h("Bryły zamiast konturu"),
              p("Zamiast rysować palec po palcu, zablokuj całą dłoń jako jedną masę, a potem podziel ją na segmenty. Kciuk ma własny rytm i powinien być budowany osobno — to najczęstszy błąd."),
              list(
                "Dłoń: klin, szerszy przy palcach, węższy przy nadgarstku.",
                "Palce: trzy walce, zwężające się ku końcowi.",
                "Kciuk: osobny walec pod kątem, nie piąty palec.",
                "Gest: najpierw uchwyt, potem napięcie mięśni."
              ),
              tip("Rysuj własne ręce", "Najlepszy model masz pod ręką. Zrób zdjęcia dłoni w różnych gestach i maluj z nich, ale zawsze buduj bryłę, nie kopiuj konturu."),
              warn("Nie rysuj wszystkich palców w jednej płaszczyźnie. Dłoń jest skręcona, palce mają różne długości i kąty. Płaska dłoń wygląda jak rękawiczka."),
              keys(["B", "Pędzel"], ["E", "Gumka"], ["Alt + klik", "Próbka"], ["Ctrl/Cmd + Alt + Z", "Cofnij"]),
              exercise("Pięć gestów", "Namaluj pięć dłoni w różnych gestach, budując bryły.", "Pięć różnych gestów", "Widoczna konstrukcja", "Spójne światło")
            ]
          )
        ]
      },
      {
        title: "Ekspresja i portfolio",
        lessons: [
          l("p-12", "Ekspresja i storytelling", 13, 50,
            "Postać musi czegoś chcieć. Inaczej jest tylko figurą w kadrze.",
            [
              lead("Ekspresja to nie mina. To cała sylwetka: napięcie ramion, ciężar na jednej nodze, kierunek spojrzenia. Widz czyta historię z postawy, zanim zobaczy twarz."),
              h("Sylwetka opowiada pierwsza"),
              p("Wypełnij postać jednolitym czernią i sprawdź, czy nadal wiesz, co robi. Jeśli sylwetka jest nieczytelna, żadne detale nie pomogą. Gest musi być widoczny z daleka."),
              list(
                "Linia akcji — jedna krzywa, która niesie ciężar i intencję.",
                "Kontrapost — przeciwne napięcia w biodrach i barkach.",
                "Kierunek spojrzenia — prowadzi wzrok widza przez kadr.",
                "Napięcie — dłoń zaciśnięta, ramię uniesione, szyja wysunięta."
              ),
              tip("Rysuj historię, nie pozę", "Zamiast „postać stoi”, napisz „postać czeka na kogoś, kto się spóźnia”. Inne napięcie, inna sylwetka. Kontekst zmienia wszystko."),
              warn("Nie ustawiaj postaci idealnie frontalnie i symetrycznie, jeśli scena nie jest portretem urzędowym. Asymetria daje życie."),
              keys(["Ctrl/Cmd + T", "Transformacja"], ["B", "Pędzel"], ["Alt + klik", "Próbka"], ["Tab", "Ukryj panele"]),
              exercise("Sylwetka z historią", "Namaluj trzy wersje tej samej postaci, każda z inną intencją.", "Trzy czytelne sylwetki", "Różne napięcia", "Historia bez twarzy")
            ]
          ),
          l("p-13", "Concept art do portfolio", 14, 55,
            "Jak zamienić umiejętności w projekt, który można pokazać klientowi.",
            [
              lead("Portfolio concept artu nie jest galerią ładnych obrazków. To dowód, że potrafisz rozwiązać problem wizualny: zaprojektować postać, środowisko lub rekwizyt zgodnie z briefem i pokazać proces."),
              h("Struktura prezentacji"),
              list(
                "Brief i moodboard — pokaż, że rozumiesz zadanie.",
                "Szkice — 3–5 wariantów, nie jeden „idealny”.",
                "Wybór i uzasadnienie — dlaczego ten kierunek.",
                "Render finalny — czysty, czytelny, w kontekście.",
                "Detale i warianty — dowód głębi myślenia."
              ),
              steps(
                "Wybierz jeden temat i napisz do niego brief na pół strony.",
                "Zbierz moodboard i określ paletę oraz światło.",
                "Zrób serię miniatur i wybierz trzy kierunki.",
                "Dopracuj jeden render finalny i dwa detale.",
                "Złóż prezentację: brief, proces, final, wnioski."
              ),
              tip("Jeden projekt, pełna historia", "Lepiej pokazać jeden projekt od briefu do finalu niż dziesięć przypadkowych obrazków. Klient kupuje proces, nie pojedynczy render."),
              warn("Nie pokazuj wszystkiego. Portfolio to wybór, nie archiwum. Pięć mocnych prac działa lepiej niż trzydzieści przeciętnych."),
              keys(["Ctrl/Cmd + Alt + Shift + E", "Scal kopię"], ["Ctrl/Cmd + Alt + S", "Zapisz kopię"], ["Ctrl/Cmd + Shift + S", "Zapisz jako"], ["Ctrl/Cmd + 0", "Dopasuj"]),
              exercise("Mini portfolio", "Zbuduj prezentację jednego projektu concept art.", "Brief i moodboard", "Trzy warianty", "Render i detale")
            ]
          )
        ]
      }
    ],
    quiz: {
      title: "Quiz: postać",
      questions: [
        {
          q: "Co jest podstawą konstrukcji głowy w metodzie Loomisa?",
          options: ["Kontur twarzy", "Kula czaszki i klin żuchwy", "Kolor skóry", "Detale oczu"],
          answer: 1,
          explain: "Loomis zaczyna od kuli czaszki i klina żuchwy, a dopiero potem dzieli twarz na proporcje. To konstrukcja, którą można obracać."
        },
        {
          q: "Jak najłatwiej zbudować dłoń?",
          options: ["Rysować palec po palcu", "Traktować ją jako klin i walce", "Kopiować kontur", "Zawsze chować w kieszeni"],
          answer: 1,
          explain: "Dłoń to klin, palce to walce, a kciuk ma osobny rytm. Bryły są łatwiejsze do obrócenia i oświetlenia niż kontur."
        },
        {
          q: "Co powinna opowiadać sylwetka postaci?",
          options: ["Kolor ubrań", "Intencję i historię", "Liczbę warstw", "Rodzaj pędzla"],
          answer: 1,
          explain: "Czarna sylwetka powinna być czytelna i opowiadać, co postać robi oraz czego chce. Detale są drugorzędne."
        },
        {
          q: "Co powinno zawierać portfolio concept artu?",
          options: ["Tylko finalne rendery", "Brief, proces i final", "Wyłącznie szkice", "Losowe obrazki"],
          answer: 1,
          explain: "Klient chce zobaczyć, jak myślisz: brief, warianty, uzasadnienie i final. Proces jest częścią produktu."
        }
      ]
    }
  });

  c({
    id: "masterclass",
    path: "painting",
    title: "Masterclass: produkcja i portfolio",
    subtitle: "Od briefu do wysyłki. Jak pracować jak studio, a nie jak hobby.",
    description: "Ostatni etap: profesjonalny pipeline, komunikacja z klientem, feedback i prezentacja. Dla osób, które chcą zamieniać umiejętności w zlecenia i spójne portfolio.",
    level: "Ekspert",
    hours: 3,
    palette: ["#7ee0c3", "#ffb37a"],
    motif: "grid",
    outcomes: [
      "Przetłumaczysz brief na kierunek artystyczny.",
      "Zbudujesz powtarzalny pipeline produkcji.",
      "Przygotujesz portfolio i zaprezentujesz projekt klientowi.",
      "Będziesz pracować z feedbackiem bez utraty jakości."
    ],
    modules: [
      {
        title: "Produkcja",
        lessons: [
          l("x-01", "Brief, moodboard i kierunek artystyczny", 13, 55,
            "Najważniejsza umiejętność zawodowa: zamiana słów klienta w decyzje wizualne.",
            [
              lead("Klient nie mówi językiem sztuki. Mówi „ma być epicko, ale nie agresywnie”. Twoim zadaniem jest przetłumaczyć to na światło, paletę, kompozycję i poziom detalu — zanim dotkniesz pędzla."),
              h("Brief w pięciu pytaniach"),
              list(
                "Kto jest odbiorcą i w jakim kontekście zobaczy obraz?",
                "Jaki nastrój ma dominować? Podaj trzy przymiotniki.",
                "Jakie elementy są obowiązkowe, a jakie zakazane?",
                "Jaki format, rozdzielczość i termin?",
                "Jak wygląda sukces? Co klient chce poczuć?"
              ),
              steps(
                "Zapisz brief własnymi słowami i wyślij klientowi do potwierdzenia.",
                "Zbierz moodboard: 8–12 obrazów, nie tylko z Twojej branży.",
                "Wyciągnij wspólne cechy: paleta, światło, faktura, kompozycja.",
                "Zaproponuj dwa kierunki, nie jeden — daj wybór, ale zawęź go.",
                "Ustal kamienie milowe: szkic, kolor, final."
              ),
              tip("Moodboard to umowa", "Moodboard pokazuje klientowi, co dokładnie kupuje. Jeśli zaakceptuje kierunek, późniejsze uwagi dotyczące „innego klimatu” są łatwiejsze do rozwiązania."),
              warn("Nie zaczynaj pracy bez pisemnego potwierdzenia briefu. Zmiana koncepcji w połowie to najczęstsza przyczyna niedopłaconych godzin."),
              keys(["Ctrl/Cmd + N", "Nowy dokument"], ["Tab", "Ukryj panele"], ["F", "Pełny ekran"], ["Ctrl/Cmd + 0", "Dopasuj"]),
              exercise("Brief i moodboard", "Napisz brief do własnego projektu i zbuduj moodboard.", "Brief na pół strony", "Moodboard 8–12 obrazów", "Dwa kierunki artystyczne")
            ]
          ),
          l("x-02", "Pipeline: od szkicu do finalnego renderu", 16, 60,
            "Powtarzalny proces, który pozwala pracować szybko i bez chaosu.",
            [
              lead("Profesjonalny pipeline to nie sztywna procedura. To zestaw bramek jakości, które pozwalają zatrzymać projekt, zanim błąd stanie się drogi. Każdy etap ma własny cel i własne kryterium akceptacji."),
              h("Pięć etapów"),
              steps(
                "Discovery — brief, referencje, ograniczenia. Cel: wspólne zrozumienie.",
                "Szkic — kompozycja i wartości. Cel: czytelna scena w 5 cm.",
                "Color rough — paleta i światło. Cel: nastrój bez detalu.",
                "Render — forma, materiały, detal. Cel: obraz gotowy do prezentacji.",
                "Polish — grading, ziarno, eksport. Cel: spójny plik końcowy."
              ),
              list(
                "Nie przechodź dalej, dopóki etap nie spełnia kryterium.",
                "Zapisuj wersje: v01, v02, final. Nie nadpisuj finalu.",
                "Pracuj w grupach warstw i nazywaj wszystko.",
                "Rób przerwy — oko męczy się szybciej niż ręka."
              ),
              tip("Zasada 80/20", "80% efektu powstaje w 20% czasu — na etapie szkicu i color rough. Jeśli te etapy są mocne, reszta to dopracowanie. Jeśli nie, żaden render tego nie naprawi."),
              warn("Nie wysyłaj klientowi pliku PSD z bałaganem. Spłaszczona wersja do prezentacji, PSD do produkcji, nazwy zgodne z umową."),
              keys(["Ctrl/Cmd + Alt + Shift + E", "Scal kopię"], ["Ctrl/Cmd + Alt + S", "Zapisz kopię"], ["Ctrl/Cmd + Shift + S", "Zapisz jako"], ["Ctrl/Cmd + J", "Duplikuj"]),
              exercise("Pipeline na sucho", "Przeprowadź mały projekt przez wszystkie pięć etapów.", "Pięć zapisanych etapów", "Kryteria akceptacji", "Nazwy wersji")
            ]
          ),
          l("x-03", "Portfolio, klient i feedback", 14, 55,
            "Jak pokazywać pracę, przyjmować uwagi i budować reputację.",
            [
              lead("Portfolio to nie lista obrazków. To argument: „potrafię rozwiązać ten typ problemu”. Klient nie kupuje pikseli, kupuje pewność, że dowieziesz efekt na czas."),
              h("Portfolio, które pracuje"),
              list(
                "Wybierz specjalizację — przynajmniej na poziomie prezentacji.",
                "Pokaż proces, nie tylko final. Brief, warianty, decyzje.",
                "Trzy–pięć najlepszych projektów zamiast trzydziestu średnich.",
                "Napisz, jaki problem rozwiązałeś, nie tylko jakim pędzlem.",
                "Dbaj o spójność wizualną strony i sposobu opisu."
              ),
              h("Feedback bez dramatu"),
              p("Uwaga klienta to informacja o tym, czego nie zrozumiał z briefu lub co nie działa w obrazie. Nie broń pierwszej wersji — zadawaj pytania. „Co konkretnie nie działa: nastrój, czytelność, kolor?”"),
              steps(
                "Powtórz uwagę własnymi słowami i potwierdź.",
                "Oddziel problem od proponowanego rozwiązania.",
                "Zaproponuj dwie opcje: minimalną i odważniejszą.",
                "Wprowadź zmiany w nowej wersji, zachowując poprzednią.",
                "Podsumuj, co zostało zmienione i dlaczego."
              ),
              tip("Pokaż w kontekście", "Prezentuj obraz w mockupie — na okładce, plakacie, ekranie. Klient łatwiej zrozumie skalę i nastrój, gdy zobaczy produkt, a nie plik na czarnym tle."),
              warn("Nie przyjmuj uwag „zrób ładniej”. Poproś o konkret: co ma być inne, dla kogo, po co. Bez tego nie da się pracować."),
              keys(["Ctrl/Cmd + Alt + Shift + E", "Scal kopię"], ["Ctrl/Cmd + Alt + S", "Zapisz kopię"], ["Ctrl/Cmd + 0", "Dopasuj"], ["Tab", "Ukryj panele"]),
              exercise("Pakiet klienta", "Przygotuj prezentację jednego projektu: brief, proces, final, mockup.", "Trzy–pięć prac", "Opis problemu", "Mockup i plik do druku")
            ]
          )
        ]
      }
    ],
    quiz: {
      title: "Quiz: produkcja",
      questions: [
        {
          q: "Po co tworzy się moodboard?",
          options: ["Aby udekorować portfolio", "Aby pokazać klientowi kierunek wizualny", "Aby zwiększyć rozdzielczość", "Aby skrócić czas renderu"],
          answer: 1,
          explain: "Moodboard to wizualna umowa: pokazuje, co klient kupuje, i zmniejsza ryzyko nieporozumień na etapie finalnym."
        },
        {
          q: "Na którym etapie powstaje najwięcej wartości obrazu?",
          options: ["Polish", "Szkic i color rough", "Eksport", "Retusz"],
          answer: 1,
          explain: "Kompozycja, wartości i nastrój decydują o odbiorze. Detal nie uratuje słabego szkicu."
        },
        {
          q: "Jak reagować na niejasny feedback „zrób ładniej”?",
          options: ["Zrobić losową zmianę", "Zapytać o konkret: co, dla kogo, po co", "Zignorować", "Zmienić cały projekt"],
          answer: 1,
          explain: "Niejasny feedback trzeba przełożyć na konkretne kryteria. Pytania o cel i odbiorcę pozwalają uniknąć zgadywania."
        },
        {
          q: "Co powinno znaleźć się w portfolio?",
          options: ["Wszystkie prace", "Wybrane projekty z pokazanym procesem", "Tylko szkice", "Tylko rendery bez opisu"],
          answer: 1,
          explain: "Portfolio to wybór najmocniejszych prac. Pokazanie procesu dowodzi, że potrafisz myśleć i rozwiązywać problemy, nie tylko malować."
        }
      ]
    }
  });
})();
