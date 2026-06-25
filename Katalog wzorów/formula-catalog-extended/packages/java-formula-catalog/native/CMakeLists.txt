cmake_minimum_required(VERSION 3.16)
project(formula_catalog_jni LANGUAGES C CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# Wskaż gdzie jest jni.h (JAVA_HOME)
if(NOT DEFINED ENV{JAVA_HOME})
  message(FATAL_ERROR "Ustaw JAVA_HOME")
endif()

set(JAVA_HOME $ENV{JAVA_HOME})
include_directories(${JAVA_HOME}/include)
if(WIN32)
  include_directories(${JAVA_HOME}/include/win32)
elseif(APPLE)
  include_directories(${JAVA_HOME}/include/darwin)
else()
  include_directories(${JAVA_HOME}/include/linux)
endif()

# Zakładamy, że budujesz razem z core (najprościej: add_subdirectory do cpp-formula-catalog)
# Tu zostawiamy placeholder i linkowanie do C API.
add_library(formula_catalog_jni SHARED jni_bridge.cpp)

# TODO: podłącz bibliotekę z cpp-formula-catalog (np. target_link_libraries(formula_catalog_jni PRIVATE formula_catalog))
