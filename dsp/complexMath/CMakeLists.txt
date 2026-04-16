cmake_minimum_required(VERSION 3.22)

set(CMAKE_CXX_STANDARD 20)

project(complexMath VERSION 0.0.1)

add_executable(complexMath)

set(DIR ../)

target_sources(complexMath PRIVATE main.cpp)

target_compile_definitions(complexMath PRIVATE SOURCE_DIR="${CMAKE_CURRENT_SOURCE_DIR}")

target_link_libraries(complexMath PRIVATE myLibrary)
