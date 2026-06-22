Specyfikacja Wymagań Oprogramowania (ang. Software Requirements Specification

1. Introduction
1.1 Purpose

Celem systemu jest dostarczenie uniwersalnego, bezpiecznego i rozszerzalnego silnika obliczeniowego umożliwiającego wykonywanie wzorów w wielu językach programowania przy zachowaniu wspólnej logiki obliczeń.

1.2 Scope

System umożliwia:

wykonywanie wzorów matematycznych i technicznych,

przetwarzanie danych wejściowych,

zarządzanie wersjami wzorów,

integrację z aplikacjami web, desktop i backend,

rozszerzanie katalogu wzorów bez modyfikacji rdzenia.

2. Overall Description
2.1 Product Perspective

System składa się z:

rdzenia obliczeniowego (AST engine),

warstwy danych (formuły w JSON),

bindingów językowych,

modułów użytkowych.

2.2 User Classes

Developer integrujący bibliotekę

Twórca aplikacji kalkulatorów

System backend przetwarzający dane

Platforma edukacyjna

3. Functional Requirements
3.1 Formula Execution

FR-1: System musi parsować wyrażenia matematyczne do postaci AST.
FR-2: System musi obliczać wynik na podstawie przekazanych zmiennych.
FR-3: System musi zgłaszać błąd w przypadku brakujących zmiennych.
FR-4: System musi obsługiwać podstawowe operatory arytmetyczne i funkcje matematyczne.

3.2 Formula Management

FR-5: System musi umożliwiać ładowanie wszystkich wzorów.
FR-6: System musi umożliwiać ładowanie wzorów według kategorii.
FR-7: System musi wspierać wersjonowanie danych.

3.3 Language Integration

FR-8: System musi udostępniać API w co najmniej 6 językach.
FR-9: API musi zachowywać spójność nazw i zachowania między językami.

3.4 Utility Tools

FR-10: System musi zawierać kalkulator wynagrodzeń.
FR-11: System musi zawierać kalkulator BMI.
FR-12: System musi zawierać przelicznik jednostek.
FR-13: System musi umożliwiać konwersję JSON do CSV.
FR-14: System musi zawierać generator haseł.
FR-15: System musi liczyć słowa i znaki w tekście.

4. Non-Functional Requirements
4.1 Performance

NFR-1: Obliczenie pojedynczego wzoru nie powinno przekraczać 1 ms w typowym środowisku backendowym.

4.2 Security

NFR-2: System nie może używać dynamicznego eval.
NFR-3: Parser musi walidować składnię przed wykonaniem.

4.3 Portability

NFR-4: Rdzeń musi być kompilowalny na Linux, Windows i macOS.

4.4 Maintainability

NFR-5: Nowy wzór musi być dodawany bez modyfikacji kodu silnika.

5. Future Enhancements

Walidacja jednostek i analiza wymiarowa

REST API

Web UI z interfejsem kalkulatorów

Publikacja jako pakiety npm, pip, NuGet, Maven

Wsparcie dla WebAssembly

Jeśli chcesz, mogę teraz przygotować:

wersję formalną SRS zgodną z IEEE 830 / ISO,

diagram architektury (opisowy lub UML),

roadmapę rozwoju produktu,

albo model biznesowy i strategię monetyzacji.