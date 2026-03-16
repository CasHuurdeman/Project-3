cmake_minimum_required(VERSION 3.22)

set(CMAKE_CXX_STANDARD 20)

project(sweepPlot VERSION 0.0.1)

add_executable(sweepPlot)

set(DIR ../)

target_sources(sweepPlot PRIVATE main.cpp)

target_compile_definitions(sweepPlot PRIVATE SOURCE_DIR="${CMAKE_CURRENT_SOURCE_DIR}")

target_link_libraries(sweepPlot PRIVATE myLibrary)