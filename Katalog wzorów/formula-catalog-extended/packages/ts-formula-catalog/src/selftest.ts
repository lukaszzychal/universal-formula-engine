import { FORMULAS } from "./data";
import { evaluate } from "./evaluator";

function almostEqual(a: number, b: number, tol: number): boolean {
  return Math.abs(a - b) <= tol;
}

let ok = 0;
let fail = 0;

for (const f of FORMULAS as any[]) {
  const tests = f.tests ?? [];
  for (const t of tests) {
    try {
      const got = evaluate(f.id, t.solve, t.input ?? {});
      const expect = Object.values(t.expect ?? {})[0] as number;
      const tol = t.tolerance ?? 1e-9;
      if (!almostEqual(got, expect, tol)) {
        // eslint-disable-next-line no-console
        console.error(`FAIL ${f.id} (${t.solve}): got=${got} expect=${expect} tol=${tol}`);
        fail++;
      } else {
        ok++;
      }
    } catch (e: any) {
      // eslint-disable-next-line no-console
      console.error(`ERR ${f.id}: ${e?.message ?? e}`);
      fail++;
    }
  }
}

if (fail > 0) {
  // eslint-disable-next-line no-console
  console.error(`Selftest: OK=${ok} FAIL=${fail}`);
  process.exit(1);
} else {
  // eslint-disable-next-line no-console
  console.log(`Selftest: OK=${ok}`);
}
