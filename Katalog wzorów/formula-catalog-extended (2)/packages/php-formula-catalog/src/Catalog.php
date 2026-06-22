<?php
declare(strict_types=1);

namespace FormulaCatalog;

final class Catalog
{
    public const CATALOG_VERSION = '1.4.0';
    public const ENGINE_MIN_VERSION = '0.2.0';

    /** @var array<int, array<string,mixed>>|null */
    private static ?array $formulas = null;

    /** @return array<int, array<string,mixed>> */
    public static function formulas(): array
    {
        if (self::$formulas !== null) {
            return self::$formulas;
        }
        $path = dirname(__DIR__) . '/resources/formulas.json';
        $json = file_get_contents($path);
        if ($json === false) {
            throw new \RuntimeException('Nie można odczytać formulas.json');
        }
        $data = json_decode($json, true, 512, JSON_THROW_ON_ERROR);
        self::$formulas = $data;
        return self::$formulas;
    }

    /** @return array<string,mixed> */
    public static function find(string $formulaId): array
    {
        foreach (self::formulas() as $f) {
            if (($f['id'] ?? '') === $formulaId) {
                return $f;
            }
        }
        throw new \InvalidArgumentException('Nie znaleziono wzoru: ' . $formulaId);
    }
}
