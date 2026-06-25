#pragma once
#ifdef __cplusplus
extern "C" {
#endif

typedef struct fc_catalog fc_catalog;

// 0 = OK, !=0 error
int fc_catalog_load(const char* formulas_json_path, fc_catalog** out_catalog);
void fc_catalog_free(fc_catalog* c);

// inputs: arrays keys[i], values[i] with length n
int fc_evaluate(fc_catalog* c, const char* formula_id, const char* solve,
                int n, const char** keys, const double* values, double* out_result);

// returns last error message (thread-local-ish, best effort)
const char* fc_last_error(void);

#ifdef __cplusplus
}
#endif
