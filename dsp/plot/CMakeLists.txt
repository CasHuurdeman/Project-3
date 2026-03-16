cmake_minimum_required(VERSION 3.22)

set(CMAKE_CXX_STANDARD 20)

project(plot VERSION 0.0.1)

add_executable(plot)

set(DIR ../)

target_sources(plot PRIVATE main.cpp)

target_compile_definitions(plot PRIVATE SOURCE_DIR="${CMAKE_CURRENT_SOURCE_DIR}")

target_link_libraries(plot PRIVATE myLibrary)
