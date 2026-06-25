# -*- coding: utf-8 -*-
from __future__ import annotations

import json
import math
import re
from pathlib import Path
from typing import Any, Dict, Set

from .units import convert, same_dimension

CATALOG_VERSION = "1.4.0"
ENGINE_MIN_VERSION = "0.2.0"

_DATA_DIR = Path(__file__).resolve().parent / "data"
FORMULAS = json.loads((_DATA_DIR / "formulas.json").read_text(encoding="utf-8"))
UNITS = json.loads((_DATA_DIR / "units.json").read_text(encoding="utf-8"))

_IDENT = re.compile(r"\b[A-Za-z_]\w*\b")
_RESERVED = {
    "sqrt","sin","cos","tan","asin","acos","atan","atan2","abs","ln","exp","log10","fact","gamma",
    "pi","PI","Infinity","NaN","ceil","floor"
}

def fact(n: float) -> float:
    if not math.isfinite(n) or n < 0:
        raise ValueError("fact(n): n musi być >= 0")
    nn = int(round(n))
    if abs(nn - n) > 1e-9:
        raise ValueError("fact(n): n musi być całkowite")
    r = 1
    for i in range(2, nn + 1):
        r *= i
    return float(r)

def gamma(z: float) -> float:
    p = [
        676.5203681218851,
        -1259.1392167224028,
        771.3234287776531,
        -176.6150291621406,
        12.507343278686905,
        -0.13857109526572012,
        9.984369578019572e-6,
        1.5056327351493116e-7,
    ]
    if z < 0.5:
        return math.pi / (math.sin(math.pi * z) * gamma(1 - z))
    z -= 1
    x = 0.9999999999998099
    for i, pi in enumerate(p):
        x += pi / (z + i + 1)
    t = z + len(p) - 0.5
    return math.sqrt(2 * math.pi) * (t ** (z + 0.5)) * math.exp(-t) * x

def _compile(expr: str) -> str:
    return expr.replace("^", "**")

def _idents(expr: str) -> Set[str]:
    return {m.group(0) for m in _IDENT.finditer(expr) if m.group(0) not in _RESERVED}

def evaluate(formula_id: str, solve: str, input: Dict[str, float]) -> float:
    f = next((x for x in FORMULAS if x.get("id") == formula_id), None)
    if not f:
        raise KeyError(f"Nie znaleziono wzoru: {formula_id}")
    forms = f.get("forms") or {}
    expr = forms.get(solve)
    if not expr:
        raise KeyError(f"Wzór {formula_id} nie ma postaci dla '{solve}'")

    ctx: Dict[str, Any] = {
        "sqrt": math.sqrt,
        "sin": math.sin,
        "cos": math.cos,
        "tan": math.tan,
        "asin": math.asin,
        "acos": math.acos,
        "atan": math.atan,
        "atan2": math.atan2,
        "abs": abs,
        "ln": math.log,
        "exp": math.exp,
        "log10": lambda x: math.log(x, 10),
        "fact": fact,
        "gamma": gamma,
        "pi": math.pi,
        "ceil": math.ceil,
        "floor": math.floor,
    }

    for k, meta in (f.get("variables") or {}).items():
        if meta.get("const") is True and isinstance(meta.get("value"), (int, float)):
            ctx[k] = float(meta["value"])

    for k, v in input.items():
        ctx[k] = float(v)

    requires = f.get("requires") or {}
    visiting: Set[str] = set()

    def ensure_var(name: str) -> None:
        if name in ctx:
            return
        if name not in forms:
            return
        if name in visiting:
            raise ValueError(f"Cykliczna zależność zmiennych: {name}")
        visiting.add(name)
        ctx[name] = eval_expr(name, str(forms[name]))
        visiting.remove(name)

    def eval_expr(out_name: str, e: str) -> float:
        deps = requires.get(out_name) or list(_idents(e))
        for dep in deps:
            ensure_var(dep)
        out = eval(_compile(e), {"__builtins__": {}}, ctx)
        out = float(out)
        if not math.isfinite(out):
            raise ValueError(f"Wynik nie jest liczbą (formula_id={formula_id}, solve={solve})")
        return out

    return eval_expr(solve, str(expr))
