from __future__ import annotations
from collections import deque
from typing import Dict, Any

def same_dimension(a: str, b: str, units_meta: Dict[str, Any]) -> bool:
    da = (units_meta.get("dimensions") or {}).get(a)
    db = (units_meta.get("dimensions") or {}).get(b)
    if not da or not db:
        return False
    keys = set(da.keys()) | set(db.keys())
    return all((da.get(k, 0) == db.get(k, 0)) for k in keys)

def convert(value: float, from_unit: str, to_unit: str, units_meta: Dict[str, Any]) -> float:
    if from_unit == to_unit:
        return float(value)
    if not same_dimension(from_unit, to_unit, units_meta):
        raise ValueError(f"Nie da się konwertować: {from_unit} -> {to_unit} (inne wymiary)")

    conv: Dict[str, float] = units_meta.get("conversions") or {}
    direct = conv.get(f"{from_unit}->{to_unit}")
    if isinstance(direct, (int, float)):
        return float(value) * float(direct)

    edges: Dict[str, list[tuple[str, float]]] = {}
    for k, f in conv.items():
        a, b = k.split("->")
        edges.setdefault(a, []).append((b, float(f)))

    q = deque([(from_unit, 1.0)])
    visited = {from_unit}
    while q:
        u, factor = q.popleft()
        for v, f in edges.get(u, []):
            if v in visited:
                continue
            nf = factor * f
            if v == to_unit:
                return float(value) * nf
            visited.add(v)
            q.append((v, nf))

    raise ValueError(f"Brak ścieżki konwersji: {from_unit} -> {to_unit}")
