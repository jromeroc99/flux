cmake_minimum_required(VERSION 3.18)
project(ej13 LANGUAGES CXX CUDA)

set(CMAKE_CUDA_STANDARD 17)
set(CMAKE_CUDA_STANDARD_REQUIRED ON)

add_executable(main main.cu)