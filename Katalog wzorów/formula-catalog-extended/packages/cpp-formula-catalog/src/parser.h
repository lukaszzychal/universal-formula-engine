#pragma once
#include <memory>
#include <string>
#include "ast.h"

namespace fc {

std::unique_ptr<Node> parse_expression(const std::string& expr);

} // namespace fc
