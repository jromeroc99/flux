cmake_minimum_required(VERSION 3.16)
project(laplace1d LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

add_executable(main
    src/main.cpp
    src/grid.cpp
    src/utils.cpp
)

target_include_directories(main PRIVATE include)
# AddressSanitizer: detecta fugas y accesos invalidos al ejecutar
target_compile_options(main PRIVATE -fsanitize=address -g)
target_link_options(main PRIVATE -fsanitize=address)
