# @formula-catalog/core

Wersja danych: 1.4.0.

## Oznaczanie

- `tier`: `daily` / `specialist`
- `kind`: `converter` / `calculator`

Konwersje jednostek (mnożnikowe) są w `UNITS` i funkcji `convert()`.
Temperatury (C/F/K) są w katalogu jako `kind=converter`.

```ts
import { UNITS, convert, evaluate } from "@formula-catalog/core";

console.log(convert(10, "km", "m", UNITS));
console.log(evaluate("electricity.power.three_phase", "P", { V: 400, I: 10, pf: 0.9 }));
```
