#include "formula_catalog_c.h"
#include "formula_catalog.h"
#include <string>
#include <unordered_map>

struct fc_catalog {
  fc::Catalog cat;
};

static thread_local std::string g_last_error;

static void set_err(const std::string& e) {
  g_last_error = e;
}

const char* fc_last_error(void) {
  return g_last_error.c_str();
}

int fc_catalog_load(const char* formulas_json_path, fc_catalog** out_catalog) {
  try {
    if (!formulas_json_path || !out_catalog) return 2;
    auto* h = new fc_catalog();
    h->cat = fc::Catalog::load_from_file(formulas_json_path);
    *out_catalog = h;
    return 0;
  } catch (const std::exception& e) {
    set_err(e.what());
    return 1;
  }
}

void fc_catalog_free(fc_catalog* c) {
  delete c;
}

int fc_evaluate(fc_catalog* c, const char* formula_id, const char* solve,
                int n, const char** keys, const double* values, double* out_result) {
  try {
    if (!c || !formula_id || !solve || !out_result) return 2;
    std::unordered_map<std::string, double> input;
    for (int i = 0; i < n; i++) {
      input[keys[i]] = values[i];
    }
    double v = fc::Evaluator::evaluate(c->cat, formula_id, solve, input);
    *out_result = v;
    return 0;
  } catch (const std::exception& e) {
    set_err(e.what());
    return 1;
  }
}
