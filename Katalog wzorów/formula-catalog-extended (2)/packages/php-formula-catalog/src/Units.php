<?php
declare(strict_types=1);

namespace FormulaCatalog;

final class Units
{
    /** @return array<string,mixed> */
    public static function meta(): array
    {
        $path = dirname(__DIR__) . '/resources/units.json';
        $json = file_get_contents($path);
        if ($json === false) {
            throw new \RuntimeException('Nie można odczytać units.json');
        }
        return json_decode($json, true, 512, JSON_THROW_ON_ERROR);
    }

    public static function sameDimension(string $a, string $b, array $meta): bool
    {
        $da = $meta['dimensions'][$a] ?? null;
        $db = $meta['dimensions'][$b] ?? null;
        if (!is_array($da) || !is_array($db)) return false;
        $keys = array_unique(array_merge(array_keys($da), array_keys($db)));
        foreach ($keys as $k) {
            if (($da[$k] ?? 0) !== ($db[$k] ?? 0)) return false;
        }
        return true;
    }

    public static function convert(float $value, string $from, string $to, array $meta): float
    {
        if ($from === $to) return $value;
        if (!self::sameDimension($from, $to, $meta)) {
            throw new \InvalidArgumentException("Nie da się konwertować: {$from} -> {$to} (inne wymiary)");
        }

        $conv = $meta['conversions'] ?? [];
        $direct = $conv["{$from}->{$to}"] ?? null;
        if (is_numeric($direct)) return $value * (float)$direct;

        $edges = [];
        foreach ($conv as $k => $f) {
            [$a, $b] = explode('->', (string)$k, 2);
            $edges[$a][] = [$b, (float)$f];
        }

        $q = [[$from, 1.0]];
        $visited = [$from => true];

        while ($q) {
            [$u, $factor] = array_shift($q);
            foreach ($edges[$u] ?? [] as $edge) {
                [$v, $f] = $edge;
                if (isset($visited[$v])) continue;
                $nf = $factor * $f;
                if ($v === $to) return $value * $nf;
                $visited[$v] = true;
                $q[] = [$v, $nf];
            }
        }

        throw new \RuntimeException("Brak ścieżki konwersji: {$from} -> {$to}");
    }
}
