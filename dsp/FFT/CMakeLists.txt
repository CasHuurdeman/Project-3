cmake_minimum_required(VERSION 3.22)

set(CMAKE_CXX_STANDARD 20)

project(FFT VERSION 0.0.1)

add_executable(FFT)

target_sources(FFT PRIVATE main.cpp)

target_compile_definitions(FFT PRIVATE SOURCE_DIR="${CMAKE_CURRENT_SOURCE_DIR}")

target_link_libraries(FFT PRIVATE myLibrary)
