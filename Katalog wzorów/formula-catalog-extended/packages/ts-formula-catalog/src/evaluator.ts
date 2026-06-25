import { FORMULAS } from "./data";

function fact(n: number): number {
  if (!Number.isFinite(n) || n < 0) throw new Error("fact(n): n musi być >= 0");
  const nn = Math.round(n);
  if (Math.abs(nn - n) > 1e-9) throw new Error("fact(n): n musi być całkowite");
  let r = 1;
  for (let i = 2; i <= nn; i++) r *= i;
  return r;
}

function gamma(z: number): number {
  const p = [
    676.5203681218851,
    -1259.1392167224028,
    771.32342877765313,
    -176.61502916214059,
    12.507343278686905,
    -0.13857109526572012,
    9.9843695780195716e-6,
    1.5056327351493116e-7,
  ];
  if (z < 0.5) {
    return Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z));
  }
  z -= 1;
  let x = 0.99999999999980993;
  for (let i = 0; i < p.length; i++) x += p[i] / (z + i + 1);
  const t = z + p.length - 0.5;
  return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
}

function compile(expr: string): (ctx: any) => number {
  const jsExpr = expr.replaceAll("^", "**");
  // eslint-disable-next-line no-new-func
  return new Function("ctx", "with(ctx){ return (" + jsExpr + "); }") as any;
}

const IDENT = /[A-Za-z_][A-Za-z0-9_]*/g;
const RESERVED = new Set([
  "sqrt","sin","cos","tan","asin","acos","atan","atan2","abs","ln","exp","log10","fact","gamma",
  "pi","PI","Math","Infinity","NaN","ceil","floor",
]);

function identifiers(expr: string): string[] {
  const out = new Set<string>();
  for (const m of expr.matchAll(IDENT)) {
    const id = m[0];
    if (!RESERVED.has(id)) out.add(id);
  }
  return [...out];
}

export function evaluate(formulaId: string, solve: string, input: Record<string, number>): number {
  const f = (FORMULAS as any[]).find(x => x.id === formulaId);
  if (!f) throw new Error(`Nie znaleziono wzoru: ${formulaId}`);
  const expr = f.forms?.[solve];
  if (!expr) throw new Error(`Wzór ${formulaId} nie ma postaci dla '${solve}'`);

  const ctx: any = {
    sqrt: Math.sqrt,
    sin: Math.sin,
    cos: Math.cos,
    tan: Math.tan,
    asin: Math.asin,
    acos: Math.acos,
    atan: Math.atan,
    atan2: Math.atan2,
    abs: Math.abs,
    ln: Math.log,
    exp: Math.exp,
    log10: (x: number) => Math.log(x) / Math.log(10),
    fact,
    gamma,
    pi: Math.PI,
    ceil: Math.ceil,
    floor: Math.floor,
  };

  for (const [k, meta] of Object.entries<any>(f.variables ?? {})) {
    if (meta?.const === true && typeof meta?.value === "number") ctx[k] = meta.value;
  }
  for (const [k, v] of Object.entries(input)) ctx[k] = v;

  const requires: Record<string, string[]> = f.requires ?? {};
  const visiting = new Set<string>();

  const ensureVar = (name: string): void => {
    if (name in ctx) return;
    const forms = f.forms ?? {};
    if (!(name in forms)) return;
    if (visiting.has(name)) throw new Error(`Cykliczna zależność zmiennych: ${name}`);
    visiting.add(name);
    ctx[name] = evalExpr(name, String(forms[name]));
    visiting.delete(name);
  };

  const evalExpr = (outName: string, e: string): number => {
    const deps = requires[outName] ?? identifiers(e);
    for (const id of deps) ensureVar(id);
    const fn = compile(e);
    const out = fn(ctx);
    if (!Number.isFinite(out)) throw new Error(`Wynik nie jest liczbą (formulaId=${formulaId})`);
    return out;
  };

  return evalExpr(solve, String(expr));
}
