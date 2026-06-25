#include "tokenizer.h"
#include <cctype>
#include <stdexcept>

namespace fc {

static void push(std::vector<Tok>& out, TokType t, const std::string& s, double n=0.0) {
  Tok tk{t, s, n};
  out.push_back(tk);
}

std::vector<Tok> tokenize(const std::string& expr) {
  std::vector<Tok> out;
  size_t i = 0;
  while (i < expr.size()) {
    char c = expr[i];
    if (std::isspace((unsigned char)c)) { i++; continue; }

    if (std::isdigit((unsigned char)c) || (c=='.' && i+1<expr.size() && std::isdigit((unsigned char)expr[i+1])) ) {
      size_t start = i;
      if (c == '.') i++;
      while (i < expr.size() && std::isdigit((unsigned char)expr[i])) i++;
      if (i < expr.size() && expr[i]=='.') {
        i++;
        while (i < expr.size() && std::isdigit((unsigned char)expr[i])) i++;
      }
      if (i < expr.size() && (expr[i]=='e' || expr[i]=='E')) {
        i++;
        if (i < expr.size() && (expr[i]=='+' || expr[i]=='-')) i++;
        while (i < expr.size() && std::isdigit((unsigned char)expr[i])) i++;
      }
      auto s = expr.substr(start, i-start);
      push(out, TokType::Number, s, std::stod(s));
      continue;
    }

    if (std::isalpha((unsigned char)c) || c=='_') {
      size_t start = i;
      i++;
      while (i < expr.size() && (std::isalnum((unsigned char)expr[i]) || expr[i]=='_')) i++;
      push(out, TokType::Ident, expr.substr(start, i-start));
      continue;
    }

    switch (c) {
      case '+': push(out, TokType::Plus, "+"); i++; break;
      case '-': push(out, TokType::Minus, "-"); i++; break;
      case '*': push(out, TokType::Star, "*"); i++; break;
      case '/': push(out, TokType::Slash, "/"); i++; break;
      case '^': push(out, TokType::Caret, "^"); i++; break;
      case '(': push(out, TokType::LParen, "("); i++; break;
      case ')': push(out, TokType::RParen, ")"); i++; break;
      case ',': push(out, TokType::Comma, ","); i++; break;
      default: throw std::runtime_error(std::string("Nieznany znak: ") + c);
    }
  }
  push(out, TokType::End, "");
  return out;
}

} // namespace fc
