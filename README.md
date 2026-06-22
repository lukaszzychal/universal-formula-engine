Repository Name

Universal Formula Engine

Short Description

A cross-language formula and calculator engine built on an AST-based core. It provides hundreds of formulas across mathematics, physics, electronics, and finance, along with practical tools such as a salary calculator (B2B/employment), BMI calculator, unit converter, password generator, JSON-to-CSV converter, and text counter.

Krótki opis

Uniwersalny silnik wzorów i kalkulatorów oparty na AST, zawierający setki wzorów z matematyki, fizyki, elektroniki i finansów oraz gotowe moduły użytkowe (BMI, wynagrodzenia B2B/UoP, przelicznik jednostek, generator haseł, konwerter JSON–CSV). Projekt zapewnia wspólny rdzeń obliczeniowy i wsparcie dla wielu języków: TypeScript, Python, PHP, C, C++, C#, Java.


Universal Formula Engine
Overview

Universal Formula Engine to wielojęzyczny silnik obliczeniowy oparty na parserze AST (Abstract Syntax Tree), umożliwiający wykonywanie wzorów matematycznych, fizycznych, elektronicznych i finansowych w sposób bezpieczny, rozszerzalny i spójny między językami programowania.

Projekt dostarcza:

setki gotowych wzorów (math, physics, electronics, finance),

modułowe pakiety (możliwość ładowania tylko wybranych kategorii),

wspólny rdzeń obliczeniowy,

bindingi dla: TypeScript, Python, PHP, C, C++, C#, Java,

dodatkowe kalkulatory użytkowe:

Salary Calculator (B2B / Employment),

BMI Calculator,

Unit Converter,

Password Generator,

JSON to CSV Converter,

Word/Character Counter.

Główne cechy

Silnik AST – brak użycia eval, bezpieczne parsowanie

Wersjonowanie wzorów i paczek

Kompatybilność wsteczna danych

Modularność (ładowanie kategorii lub pojedynczych wzorów)

Rozszerzalność (możliwość dodawania nowych wzorów bez zmiany silnika)

Możliwość przyszłej walidacji jednostek i kontroli wymiarów

Architektura
1. Formula Data Layer

Pliki JSON zawierające:

id wzoru

kategorię

zmienne wejściowe

zmienne wyjściowe

wyrażenie matematyczne

zależności (requires)

testy referencyjne

2. AST Engine Core (C/C++)

Parser wyrażeń

Budowa drzewa składniowego

Interpreter AST

C API do integracji z innymi językami

3. Language Bindings

TypeScript

Python

PHP

C#

Java

C++

4. Utility Modules

Niezależne moduły użytkowe (BMI, salary, converter itd.)

Przykładowe użycie (Python)
from formula_engine import evaluate

result = evaluate("math.percent_change", {
    "old_value": 100,
    "new_value": 120
})
Struktura repozytorium
/dist
  /v1
    formulas.json

/packages
  /cpp-core
  /typescript
  /python
  /php
  /csharp
  /java

/extra_tools