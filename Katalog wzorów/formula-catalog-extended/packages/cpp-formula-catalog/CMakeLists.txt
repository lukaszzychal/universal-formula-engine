cmake_minimum_required(VERSION 3.16)
project(formula_catalog_core LANGUAGES C CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

add_library(formula_catalog STATIC
  src/mini_json.cpp
  src/tokenizer.cpp
  src/parser.cpp
  src/evaluator.cpp
  src/catalog.cpp
  src/c_api.cpp
)

target_include_directories(formula_catalog PUBLIC include src)

add_executable(fc_eval examples/cli.cpp)
target_link_libraries(fc_eval PRIVATE formula_catalog)
