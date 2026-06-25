# cpp-formula-catalog

Szkielet + działający silnik (AST) dla C/C++.

- Ładuje `dist/v1/formulas.json`
- Liczy `forms[solve]` z resolverem zależności (`requires` + `forms`)
- Funkcje: sqrt, sin, cos, tan, asin, acos, atan, atan2, abs, ln, exp, log10, fact, gamma (tgamma), pi

## Build (CMake)

```bash
cmake -S . -B build
cmake --build build
./build/fc_eval physics.kinematics.v v s=100 t=20
```
