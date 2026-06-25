#include "formula_catalog.h"
#include "parser.h"
#include <cmath>
#include <stdexcept>
#include <unordered_set>

namespace fc {

static double fact(double n) {
  if (!std::isfinite(n) || n < 0) throw std::runtime_error("fact(n): n musi być >= 0");
  double rn = std::round(n);
  if (std::fabs(rn - n) > 1e-9) throw std::runtime_error("fact(n): n musi być całkowite");
  long long nn = (long long)rn;
  double r = 1.0;
  for (long long i = 2; i <= nn; i++) r *= (double)i;
  return r;
}

static double eval_node(const Node& n, const std::unordered_map<std::string, double>& ctx) {
  switch (n.type) {
    case NodeType::Number: return n.number;
    case NodeType::Variable: {
      auto it = ctx.find(n.name);
      if (it == ctx.end()) throw std::runtime_error("Brak zmiennej: " + n.name);
      return it->second;
    }
    case NodeType::Unary: {
      double a = eval_node(*n.args[0], ctx);
      if (n.name == "+") return +a;
      if (n.name == "-") return -a;
      throw std::runtime_error("Nieznany operator unary: " + n.name);
    }
    case NodeType::Binary: {
      double a = eval_node(*n.args[0], ctx);
      double b = eval_node(*n.args[1], ctx);
      if (n.name == "+") return a + b;
      if (n.name == "-") return a - b;
      if (n.name == "*") return a * b;
      if (n.name == "/") return a / b;
      if (n.name == "^") return std::pow(a, b);
      throw std::runtime_error("Nieznany operator: " + n.name);
    }
    case NodeType::Call: {
      const std::string& fn = n.name;
      auto arg = [&](size_t i){ return eval_node(*n.args[i], ctx); };
      if (fn == "sqrt") return std::sqrt(arg(0));
      if (fn == "sin") return std::sin(arg(0));
      if (fn == "cos") return std::cos(arg(0));
      if (fn == "tan") return std::tan(arg(0));
      if (fn == "asin") return std::asin(arg(0));
      if (fn == "acos") return std::acos(arg(0));
      if (fn == "atan") return std::atan(arg(0));
      if (fn == "atan2") return std::atan2(arg(0), arg(1));
      if (fn == "abs") return std::fabs(arg(0));
      if (fn == "ln") return std::log(arg(0));
      if (fn == "exp") return std::exp(arg(0));
      if (fn == "log10") return std::log10(arg(0));
      if (fn == "fact") return fact(arg(0));
      if (fn == "gamma") return std::tgamma(arg(0));
      throw std::runtime_error("Nieznana funkcja: " + fn);
    }
  }
  throw std::runtime_error("Nieznany typ węzła");
}

static bool is_reserved(const std::string& s) {
  static const std::unordered_set<std::string> r = {
    "sqrt","sin","cos","tan","asin","acos","atan","atan2","abs","ln","exp","log10","fact","gamma",
    "pi","PI","Infinity","NaN"
  };
  return r.count(s) != 0;
}

double Evaluator::evaluate(const Catalog& c, const std::string& formulaId, const std::string& solve,
                           const std::unordered_map<std::string, double>& input) {
  const auto& f = c.get(formulaId);
  auto it = f.forms.find(solve);
  if (it == f.forms.end()) throw std::runtime_error("Brak postaci: " + solve);

  std::unordered_map<std::string, double> ctx = input;
  ctx["pi"] = M_PI;

  for (auto& kv : f.constants) ctx[kv.first] = kv.second;

  std::unordered_set<std::string> visiting;

  std::function<void(const std::string&)> ensure = [&](const std::string& name) {
    if (ctx.find(name) != ctx.end()) return;
    if (is_reserved(name)) return;
    auto fit = f.forms.find(name);
    if (fit == f.forms.end()) return;

    if (visiting.count(name)) throw std::runtime_error("Cykliczna zależność: " + name);
    visiting.insert(name);

    const std::string& expr = fit->second;
    auto depsIt = f.requires.find(name);
    if (depsIt != f.requires.end()) {
      for (const auto& d : depsIt->second) ensure(d);
    }

    auto ast = parse_expression(expr);
    double v = eval_node(*ast, ctx);
    if (!std::isfinite(v)) throw std::runtime_error("Wynik nie jest liczbą");
    ctx[name] = v;

    visiting.erase(name);
  };

  // dependencies for main solve
  auto depsIt = f.requires.find(solve);
  if (depsIt != f.requires.end()) {
    for (const auto& d : depsIt->second) ensure(d);
  }

  auto ast = parse_expression(it->second);
  double out = eval_node(*ast, ctx);
  if (!std::isfinite(out)) throw std::runtime_error("Wynik nie jest liczbą");
  return out;
}

} // namespace fc
