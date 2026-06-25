#include "mini_json.h"
#include <cctype>

namespace fc {

struct P {
  std::string_view s;
  size_t i = 0;

  char peek() const { return i < s.size() ? s[i] : '\0'; }
  char get() { return i < s.size() ? s[i++] : '\0'; }

  void ws() {
    while (i < s.size() && std::isspace((unsigned char)s[i])) i++;
  }

  [[noreturn]] void err(const char* msg) const {
    throw std::runtime_error(std::string("JSON parse error: ") + msg);
  }

  bool consume(char c) {
    ws();
    if (peek() == c) { i++; return true; }
    return false;
  }

  Json parse_value() {
    ws();
    char c = peek();
    if (c == '"') return Json{parse_string()};
    if (c == '{') return Json{parse_object()};
    if (c == '[') return Json{parse_array()};
    if (c == 't') { expect("true"); return Json{true}; }
    if (c == 'f') { expect("false"); return Json{false}; }
    if (c == 'n') { expect("null"); return Json{JsonNull{}}; }
    if (c == '-' || std::isdigit((unsigned char)c)) return Json{parse_number()};
    err("unexpected char");
  }

  void expect(const char* lit) {
    ws();
    for (const char* p = lit; *p; ++p) {
      if (get() != *p) err("expected literal");
    }
  }

  JsonStr parse_string() {
    ws();
    if (get() != '"') err("expected string");
    std::string out;
    while (true) {
      char c = get();
      if (c == '\0') err("unterminated string");
      if (c == '"') break;
      if (c == '\\') {
        char e = get();
        switch (e) {
          case '"': out.push_back('"'); break;
          case '\\': out.push_back('\\'); break;
          case '/': out.push_back('/'); break;
          case 'b': out.push_back('\b'); break;
          case 'f': out.push_back('\f'); break;
          case 'n': out.push_back('\n'); break;
          case 'r': out.push_back('\r'); break;
          case 't': out.push_back('\t'); break;
          case 'u': {
            // Minimal: obsługujemy tylko ASCII \u00XX
            char h1 = get(), h2 = get(), h3 = get(), h4 = get();
            auto hex = [](char x)->int{
              if ('0'<=x && x<='9') return x-'0';
              if ('a'<=x && x<='f') return 10 + (x-'a');
              if ('A'<=x && x<='F') return 10 + (x-'A');
              return -1;
            };
            int v = (hex(h1)<<12) | (hex(h2)<<8) | (hex(h3)<<4) | hex(h4);
            if (v < 0) err("bad unicode escape");
            if (v <= 0x7F) out.push_back((char)v);
            else out.push_back('?'); // fallback
            break;
          }
          default: err("bad escape");
        }
      } else {
        out.push_back(c);
      }
    }
    return out;
  }

  JsonNum parse_number() {
    ws();
    size_t start = i;
    if (peek() == '-') i++;
    while (std::isdigit((unsigned char)peek())) i++;
    if (peek() == '.') {
      i++;
      while (std::isdigit((unsigned char)peek())) i++;
    }
    if (peek() == 'e' || peek() == 'E') {
      i++;
      if (peek() == '+' || peek() == '-') i++;
      while (std::isdigit((unsigned char)peek())) i++;
    }
    std::string tmp(s.substr(start, i-start));
    try {
      return std::stod(tmp);
    } catch (...) {
      err("bad number");
    }
  }

  JsonArr parse_array() {
    ws();
    if (get() != '[') err("expected array");
    JsonArr a;
    ws();
    if (consume(']')) return a;
    while (true) {
      a.push_back(parse_value());
      ws();
      if (consume(']')) break;
      if (!consume(',')) err("expected ,");
    }
    return a;
  }

  JsonObj parse_object() {
    ws();
    if (get() != '{') err("expected object");
    JsonObj o;
    ws();
    if (consume('}')) return o;
    while (true) {
      auto k = parse_string();
      ws();
      if (!consume(':')) err("expected :");
      auto v = parse_value();
      o.emplace(std::move(k), std::move(v));
      ws();
      if (consume('}')) break;
      if (!consume(',')) err("expected ,");
    }
    return o;
  }
};

Json parse_json(std::string_view s) {
  P p{s};
  Json j = p.parse_value();
  p.ws();
  if (p.i != s.size()) throw std::runtime_error("JSON parse error: trailing data");
  return j;
}

} // namespace fc
