cmake_minimum_required(VERSION 3.22)

set(CMAKE_CXX_STANDARD 20)

project(convoluteWAV VERSION 0.0.1)

add_executable(convoluteWAV)

target_sources(convoluteWAV PRIVATE main.cpp)

target_compile_definitions(convoluteWAV PRIVATE SOURCE_DIR="${CMAKE_CURRENT_SOURCE_DIR}")

target_link_libraries(convoluteWAV PRIVATE myLibrary)