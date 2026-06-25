# java-formula-catalog

Szkielet wrappera Java (JNI).

W praktyce:
- budujesz natywną bibliotekę JNI, która woła C API z `cpp-formula-catalog`
- ładujesz ją w Javie przez `System.loadLibrary(...)`

Tu jest minimalny szablon: kod Java + pliki pod CMake.
