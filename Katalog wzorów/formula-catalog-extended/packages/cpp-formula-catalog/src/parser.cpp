#include "parser.h"
#include "tokenizer.h"
#include <stdexcept>

namespace fc {

std::unique_ptr<Node> Node::num(double v) {
  auto n = std::make_unique<Node>();
  n->type = NodeType::Number;
  n->number = v;
  return n;
}
std::unique_ptr<Node> Node::var(std::string nme) {
  auto n = std::make_unique<Node>();
  n->type = NodeType::Variable;
  n->name = std::move(nme);
  return n;
}
std::unique_ptr<Node> Node::unary(std::string op, std::unique_ptr<Node> a) {
  auto n = std::make_unique<Node>();
  n->type = NodeType::Unary;
  n->name = std::move(op);
  n->args.push_back(std::move(a));
  return n;
}
std::unique_ptr<Node> Node::binary(std::string op, std::unique_ptr<Node> a, std::unique_ptr<Node> b) {
  auto n = std::make_unique<Node>();
  n->type = NodeType::Binary;
  n->name = std::move(op);
  n->args.push_back(std::move(a));
  n->args.push_back(std::move(b));
  return n;
}
std::unique_ptr<Node> Node::call(std::string fn, std::vector<std::unique_ptr<Node>> args) {
  auto n = std::make_unique<Node>();
  n->type = NodeType::Call;
  n->name = std::move(fn);
  n->args = std::move(args);
  return n;
}

struct Parser {
  std::vector<Tok> toks;
  size_t i = 0;

  const Tok& peek() const { return toks[i]; }
  const Tok& get() { return toks[i++]; }
  bool accept(TokType t) { if (peek().t == t) { i++; return true; } return false; }
  void expect(TokType t, const char* msg) { if (!accept(t)) throw std::runtime_error(msg); }

  std::unique_ptr<Node> parse_expr() { // + -
    auto left = parse_term();
    while (true) {
      if (accept(TokType::Plus)) left = Node::binary("+", std::move(left), parse_term());
      else if (accept(TokType::Minus)) left = Node::binary("-", std::move(left), parse_term());
      else break;
    }
    return left;
  }

  std::unique_ptr<Node> parse_term() { // * /
    auto left = parse_power();
    while (true) {
      if (accept(TokType::Star)) left = Node::binary("*", std::move(left), parse_power());
      else if (accept(TokType::Slash)) left = Node::binary("/", std::move(left), parse_power());
      else break;
    }
    return left;
  }

  std::unique_ptr<Node> parse_power() { // right-assoc ^
    auto left = parse_unary();
    if (accept(TokType::Caret)) {
      auto right = parse_power();
      return Node::binary("^", std::move(left), std::move(right));
    }
    return left;
  }

  std::unique_ptr<Node> parse_unary() {
    if (accept(TokType::Plus)) return Node::unary("+", parse_unary());
    if (accept(TokType::Minus)) return Node::unary("-", parse_unary());
    return parse_primary();
  }

  std::unique_ptr<Node> parse_primary() {
    if (accept(TokType::Number)) {
      return Node::num(toks[i-1].num);
    }
    if (accept(TokType::Ident)) {
      std::string name = toks[i-1].text;
      if (accept(TokType::LParen)) {
        std::vector<std::unique_ptr<Node>> args;
        if (!accept(TokType::RParen)) {
          args.push_back(parse_expr());
          while (accept(TokType::Comma)) {
            args.push_back(parse_expr());
          }
          expect(TokType::RParen, "Oczekiwano ')'");
        }
        return Node::call(std::move(name), std::move(args));
      }
      return Node::var(std::move(name));
    }
    if (accept(TokType::LParen)) {
      auto n = parse_expr();
      expect(TokType::RParen, "Oczekiwano ')'");
      return n;
    }
    throw std::runtime_error("Niepoprawne wyrażenie");
  }
};

std::unique_ptr<Node> parse_expression(const std::string& expr) {
  Parser p{tokenize(expr)};
  auto n = p.parse_expr();
  if (p.peek().t != TokType::End) throw std::runtime_error("Nadmiarowe tokeny");
  return n;
}

} // namespace fc
