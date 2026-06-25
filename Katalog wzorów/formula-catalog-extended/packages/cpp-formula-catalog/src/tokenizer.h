#pragma once
#include <string>
#include <vector>

namespace fc {

enum class TokType {
  End,
  Number,
  Ident,
  Plus, Minus, Star, Slash, Caret,
  LParen, RParen,
  Comma
};

struct Tok {
  TokType t;
  std::string text;
  double num = 0.0;
};

std::vector<Tok> tokenize(const std::string& expr);

} // namespace fc
