#include "formula_catalog.h"
#include <iostream>
#include <unordered_map>
#include <string>

static void usage() {
  std::cout << "fc_eval <formulaId> <solve> k=v k2=v2 ...\n";
  std::cout << "Wymaga ustawienia zmiennej środowiskowej FC_FORMULAS=ścieżka/do/formulas.json\n";
}

int main(int argc, char** argv) {
  if (argc < 3) { usage(); return 2; }
  const char* fp = std::getenv("FC_FORMULAS");
  if (!fp) { usage(); return 2; }

  std::string formulaId = argv[1];
  std::string solve = argv[2];
  std::unordered_map<std::string, double> input;

  for (int i = 3; i < argc; i++) {
    std::string s = argv[i];
    auto pos = s.find('=');
    if (pos == std::string::npos) continue;
    auto k = s.substr(0, pos);
    auto v = std::stod(s.substr(pos+1));
    input[k] = v;
  }

  try {
    auto cat = fc::Catalog::load_from_file(fp);
    double out = fc::Evaluator::evaluate(cat, formulaId, solve, input);
    std::cout << out << "\n";
    return 0;
  } catch (const std::exception& e) {
    std::cerr << "ERR: " << e.what() << "\n";
    return 1;
  }
}
