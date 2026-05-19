//
// Created by cashu on 01/12/2025.
//
#include <iostream>
#include <array>
#include <complex>
#include "FFT.h"

using std::complex;
int main()
{
  const int fftSize = 16;
  std::array<double, fftSize> X{1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0};
  std::array<double, fftSize> Y{0.5,0.5,0,0,0,0,0,0,0,0,0,0,0,0,0,0}; //when this is a pulse, nothing happens

  std::array<double, fftSize> Z{0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0};


  realfft_packed(&X[0], fftSize);
  realfft_packed(&Y[0], fftSize);


//Tijdsdomein bewerking
  const float a = 1;
  const float b = 0;

  Z[0] = X[0] * Y[0] * a + b;
  for (int i = 2; i < fftSize; i+=2) {
      complex z1(X[i], X[i+1]);
      complex z2(Y[i], Y[i+1]);

      complex z = (z1*z2);

      Z[i] = real(z) * a + b;
      Z[i+1] = imag(z) * a + b;
    // std::cout << abs(z) << "," << arg(z) << "               " << real(z) << "," << imag(z) << "\n";
  }
  Z[1] = X[1]*Y[1] * a + b;


  std::cout << "Frequency domain: " << std::endl;
  std::cout << Z[0] * fftSize * fftSize << std::endl;
  for (int i = 2; i < fftSize; i+=2)
  {
    complex z(Z[i], Z[i+1]);

    std::cout << abs(z) * fftSize * fftSize << std::endl;
  }
  std::cout << Z[1] * fftSize * fftSize << std::endl;

  irealfft_packed(&Z[0], fftSize);

  //Make sure to normalise
  std::cout << "\nTime domain: " << std::endl;
  for (double i : Z)
  {
    i *= fftSize;
    if (i < 1.0e-14) i = 0;

    std::cout << i << std::endl;
  }

  return 0;
}