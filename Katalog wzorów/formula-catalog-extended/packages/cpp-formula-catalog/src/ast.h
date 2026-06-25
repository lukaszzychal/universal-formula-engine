#pragma once
#include <string>
#include <vector>
#include <memory>

namespace fc {

enum class NodeType {
  Number,
  Variable,
  Unary,
  Binary,
  Call,
};

struct Node {
  NodeType type;
  double number = 0.0;
  std::string name; // variable or function name or operator
  std::vector<std::unique_ptr<Node>> args;

  static std::unique_ptr<Node> num(double v);
  static std::unique_ptr<Node> var(std::string n);
  static std::unique_ptr<Node> unary(std::string op, std::unique_ptr<Node> a);
  static std::unique_ptr<Node> binary(std::string op, std::unique_ptr<Node> a, std::unique_ptr<Node> b);
  static std::unique_ptr<Node> call(std::string fn, std::vector<std::unique_ptr<Node>> args);
};

} // namespace fc
