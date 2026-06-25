# formula-catalog (Python)

Wersja danych: 1.4.0.

- `tier`: `daily` / `specialist`
- `kind`: `converter` / `calculator`

```python
from formula_catalog import UNITS, evaluate
from formula_catalog.units import convert

print(convert(10, "km", "m", UNITS))
print(evaluate("health.tdee", "tdee", {"bmr": 1800, "activity": 1.55}))
```
