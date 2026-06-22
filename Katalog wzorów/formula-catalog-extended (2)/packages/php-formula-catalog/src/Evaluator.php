<?php
declare(strict_types=1);

namespace FormulaCatalog;

final class Evaluator
{
    /** @param array<string,float|int> $input */
    public static function evaluate(string $formulaId, string $solve, array $input): float
    {
        $f = Catalog::find($formulaId);
        $forms = $f['forms'] ?? [];
        if (!is_array($forms) || !array_key_exists($solve, $forms)) {
            throw new \InvalidArgumentException("Wzór {$formulaId} nie ma postaci dla '{$solve}'");
        }

        $ctx = [
            'sqrt' => fn(float $x): float => sqrt($x),
            'sin' => fn(float $x): float => sin($x),
            'cos' => fn(float $x): float => cos($x),
            'tan' => fn(float $x): float => tan($x),
            'asin' => fn(float $x): float => asin($x),
            'acos' => fn(float $x): float => acos($x),
            'atan' => fn(float $x): float => atan($x),
            'atan2' => fn(float $y, float $x): float => atan2($y, $x),
            'abs' => fn(float $x): float => abs($x),
            'ln' => fn(float $x): float => log($x),
            'exp' => fn(float $x): float => exp($x),
            'log10' => fn(float $x): float => log10($x),
            'ceil' => fn(float $x): float => (float)ceil($x),
            'floor' => fn(float $x): float => (float)floor($x),
            'fact' => function (float $n): float {
                if (!is_finite($n) || $n < 0) {
                    throw new \InvalidArgumentException('fact(n): n musi być >= 0');
                }
                $nn = (int)round($n);
                if (abs($nn - $n) > 1e-9) {
                    throw new \InvalidArgumentException('fact(n): n musi być całkowite');
                }
                $r = 1.0;
                for ($i = 2; $i <= $nn; $i++) {
                    $r *= $i;
                }
                return $r;
            },
            'pi' => (float)M_PI,
        ];

        $vars = $f['variables'] ?? [];
        if (is_array($vars)) {
            foreach ($vars as $k => $meta) {
                if (is_array($meta) && ($meta['const'] ?? false) === true && isset($meta['value']) && is_numeric($meta['value'])) {
                    $ctx[$k] = (float)$meta['value'];
                }
            }
        }

        foreach ($input as $k => $v) {
            $ctx[$k] = (float)$v;
        }

        $reserved = [
            'sqrt'=>true,'sin'=>true,'cos'=>true,'tan'=>true,'asin'=>true,'acos'=>true,'atan'=>true,'atan2'=>true,
            'abs'=>true,'ln'=>true,'exp'=>true,'log10'=>true,'ceil'=>true,'floor'=>true,'fact'=>true,
            'pi'=>true,'PI'=>true,'Infinity'=>true,'NaN'=>true,
        ];
        $visiting = [];

        $evalExpr = function (string $expr) use (&$ctx): float {
            $expr = str_replace('^', '**', $expr);
            return Evaluator::evalRaw($expr, $ctx);
        };

        $ensureVar = function (string $name) use (&$ensureVar, &$ctx, &$forms, &$visiting, $reserved, $evalExpr): void {
            if (array_key_exists($name, $ctx)) return;
            if (!array_key_exists($name, $forms)) return;

            if (in_array($name, $visiting, true)) {
                throw new \RuntimeException('Cykliczna zależność zmiennych: ' . $name);
            }

            $visiting[] = $name;
            $ctx[$name] = (function (string $expr) use (&$ensureVar, $reserved, $evalExpr): float {
                if (preg_match_all('/\b[A-Za-z_]\w*\b/', $expr, $m)) {
                    foreach ($m[0] as $id) {
                        if (isset($reserved[$id])) continue;
                        $ensureVar($id);
                    }
                }
                return $evalExpr($expr);
            })((string)$forms[$name]);
            array_pop($visiting);
        };

        $mainExpr = (string)$forms[$solve];
        if (preg_match_all('/\b[A-Za-z_]\w*\b/', $mainExpr, $m)) {
            foreach ($m[0] as $id) {
                if (isset($reserved[$id])) continue;
                $ensureVar($id);
            }
        }

        return $evalExpr($mainExpr);
    }

    /** @param array<string,mixed> $ctx */
    private static function evalRaw(string $expr, array $ctx): float
    {
        extract($ctx, EXTR_SKIP);
        $code = 'return ' . $expr . ';';

        try {
            /** @var float|int $out */
            $out = eval($code);
        } catch (\Throwable $e) {
            throw new \RuntimeException('Błąd ewaluacji: ' . $e->getMessage(), 0, $e);
        }

        $out = (float)$out;
        if (!is_finite($out)) {
            throw new \RuntimeException('Wynik nie jest liczbą');
        }
        return $out;
    }
}
