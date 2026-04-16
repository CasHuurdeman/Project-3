//
// Created by cashu on 12/11/2025.
//
#include <iostream>
#include <complex>

using std::complex;
double PI = acos(-1);

int main()
{
    constexpr std::complex i(0.0, 1.0);

    std::cout << pow(i,i) << std::endl;
    return 0;
}