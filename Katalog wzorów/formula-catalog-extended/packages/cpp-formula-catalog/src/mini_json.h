#pragma once
#include <string>
#include <string_view>
#include <vector>
#include <map>
#include <variant>
#include <stdexcept>

namespace fc {

struct Json;
using JsonNull = std::monostate;
using JsonBool = bool;
using JsonNum = double;
using JsonStr = std::string;
using JsonArr = std::vector<Json>;
using JsonObj = std::map<std::string, Json>;
using JsonVal = std::variant<JsonNull, JsonBool, JsonNum, JsonStr, JsonArr, JsonObj>;

struct Json {
  JsonVal v;

  bool is_null() const { return std::holds_alternative<JsonNull>(v); }
  bool is_bool() const { return std::holds_alternative<JsonBool>(v); }
  bool is_num() const { return std::holds_alternative<JsonNum>(v); }
  bool is_str() const { return std::holds_alternative<JsonStr>(v); }
  bool is_arr() const { return std::holds_alternative<JsonArr>(v); }
  bool is_obj() const { return std::holds_alternative<JsonObj>(v); }

  const JsonBool& as_bool() const { return std::get<JsonBool>(v); }
  const JsonNum& as_num() const { return std::get<JsonNum>(v); }
  const JsonStr& as_str() const { return std::get<JsonStr>(v); }
  const JsonArr& as_arr() const { return std::get<JsonArr>(v); }
  const JsonObj& as_obj() const { return std::get<JsonObj>(v); }

  JsonObj& obj() { return std::get<JsonObj>(v); }
  JsonArr& arr() { return std::get<JsonArr>(v); }
};

Json parse_json(std::string_view s);

} // namespace fc
