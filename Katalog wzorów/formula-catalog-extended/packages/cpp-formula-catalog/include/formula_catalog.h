#pragma once
#include <string>
#include <unordered_map>
#include <vector>
#include <map>

namespace fc {

struct Formula {
  std::string id;
  std::string tier;
  std::string kind;
  std::map<std::string, std::string> forms;                 // output -> expr
  std::map<std::string, std::vector<std::string>> requires; // output -> deps
  std::map<std::string, double> constants;                  // var -> value
};

class Catalog {
public:
  static Catalog load_from_file(const std::string& formulasJsonPath);

  const Formula& get(const std::string& id) const;

private:
  std::unordered_map<std::string, Formula> byId_;
};

class Evaluator {
public:
  static double evaluate(const Catalog& c, const std::string& formulaId, const std::string& solve,
                         const std::unordered_map<std::string, double>& input);
};

} // namespace fc
