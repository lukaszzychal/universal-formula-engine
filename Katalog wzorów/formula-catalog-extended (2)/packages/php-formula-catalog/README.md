# formula-catalog/core (PHP)

Wersja danych: 1.4.0.

```php
use FormulaCatalog\Evaluator;
use FormulaCatalog\Units;

$meta = Units::meta();
echo Units::convert(10.0, "km", "m", $meta) . PHP_EOL;

$P = Evaluator::evaluate("electricity.power.three_phase", "P", ["V" => 400, "I" => 10, "pf" => 0.9]);
echo $P . PHP_EOL;
```
