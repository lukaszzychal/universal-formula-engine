export type DimensionVector = Record<string, number>;

function key(from: string, to: string): string {
  return `${from}->${to}`;
}

export function getDimension(unit: string, unitsMeta: any): DimensionVector | null {
  return unitsMeta.dimensions?.[unit] ?? null;
}

export function sameDimension(a: string, b: string, unitsMeta: any): boolean {
  const da = getDimension(a, unitsMeta);
  const db = getDimension(b, unitsMeta);
  if (!da || !db) return false;
  const dims = new Set([...Object.keys(da), ...Object.keys(db)]);
  for (const k of dims) {
    if ((da[k] ?? 0) !== (db[k] ?? 0)) return false;
  }
  return true;
}

export function convert(value: number, fromUnit: string, toUnit: string, unitsMeta: any): number {
  if (fromUnit === toUnit) return value;
  if (!sameDimension(fromUnit, toUnit, unitsMeta)) {
    throw new Error(`Nie da się konwertować: ${fromUnit} -> ${toUnit} (inne wymiary)`);
  }

  const conv: Record<string, number> = unitsMeta.conversions ?? {};
  const direct = conv[key(fromUnit, toUnit)];
  if (typeof direct === "number") return value * direct;

  const edges: Record<string, Array<[string, number]>> = {};
  for (const k of Object.keys(conv)) {
    const [a, b] = k.split("->");
    edges[a] ??= [];
    edges[a].push([b, conv[k]]);
  }

  const q: Array<[string, number]> = [[fromUnit, 1]];
  const visited = new Set<string>([fromUnit]);

  while (q.length) {
    const [u, factor] = q.shift()!;
    for (const [v, f] of edges[u] ?? []) {
      if (visited.has(v)) continue;
      const nf = factor * f;
      if (v === toUnit) return value * nf;
      visited.add(v);
      q.push([v, nf]);
    }
  }

  throw new Error(`Brak ścieżki konwersji: ${fromUnit} -> ${toUnit}`);
}
