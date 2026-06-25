#include "formula_catalog.h"
#include "mini_json.h"
#include <fstream>
#include <sstream>
#include <stdexcept>

namespace fc {

static std::string read_all(const std::string& path) {
  std::ifstream in(path, std::ios::binary);
  if (!in) throw std::runtime_error("Nie można otworzyć pliku: " + path);
  std::ostringstream ss;
  ss << in.rdbuf();
  return ss.str();
}

Catalog Catalog::load_from_file(const std::string& formulasJsonPath) {
  Catalog c;
  auto txt = read_all(formulasJsonPath);
  Json root = parse_json(txt);
  if (!root.is_arr()) throw std::runtime_error("formulas.json: oczekiwano tablicy");

  for (const auto& item : root.as_arr()) {
    if (!item.is_obj()) continue;
    const auto& o = item.as_obj();
    auto idIt = o.find("id");
    if (idIt == o.end() || !idIt->second.is_str()) continue;

    Formula f;
    f.id = idIt->second.as_str();

    auto tierIt = o.find("tier");
    if (tierIt != o.end() && tierIt->second.is_str()) {
      f.tier = tierIt->second.as_str();
    }

    auto kindIt = o.find("kind");
    if (kindIt != o.end() && kindIt->second.is_str()) {
      f.kind = kindIt->second.as_str();
    }

    // forms
    auto formsIt = o.find("forms");
    if (formsIt != o.end() && formsIt->second.is_obj()) {
      for (auto& kv : formsIt->second.as_obj()) {
        if (kv.second.is_str()) f.forms[kv.first] = kv.second.as_str();
      }
    }

    // requires
    auto reqIt = o.find("requires");
    if (reqIt != o.end() && reqIt->second.is_obj()) {
      for (auto& kv : reqIt->second.as_obj()) {
        if (!kv.second.is_arr()) continue;
        std::vector<std::string> deps;
        for (const auto& x : kv.second.as_arr()) {
          if (x.is_str()) deps.push_back(x.as_str());
        }
        f.requires[kv.first] = std::move(deps);
      }
    }

    // constants from variables
    auto varsIt = o.find("variables");
    if (varsIt != o.end() && varsIt->second.is_obj()) {
      for (auto& vk : varsIt->second.as_obj()) {
        if (!vk.second.is_obj()) continue;
        const auto& meta = vk.second.as_obj();
        auto cIt = meta.find("const");
        auto vIt = meta.find("value");
        if (cIt != meta.end() && cIt->second.is_bool() && cIt->second.as_bool() == true &&
            vIt != meta.end() && vIt->second.is_num()) {
          f.constants[vk.first] = vIt->second.as_num();
        }
      }
    }

    c.byId_.emplace(f.id, std::move(f));
  }

  return c;
}

const Formula& Catalog::get(const std::string& id) const {
  auto it = byId_.find(id);
  if (it == byId_.end()) throw std::runtime_error("Nie znaleziono wzoru: " + id);
  return it->second;
}

} // namespace fc
