//
// Created by cashu on 01/12/2025.
//
#include <iostream>
#include <vector>
#include <array>
#include <complex>
#include "FFT.h"
#include "readWAV.h"
#include "writeToWAV.h"
#include "writeToFile.h"

//FFT CONVOLUTION --> 0
//FFT DECONVOLUTION --> 1
//NON-FFT CONVOLUTION --> 2
#define convolutionState 0

//Personal array-convolution --> 0
//WAV-convolution --> 1
#define sourceType 1

std::string sourceDir = SOURCE_DIR;


//========================================PERSONAL ARRAYS=================================
std::vector<float> audio = {1,1,1,1,1,1,1,1,1,1};
std::vector<float> impulse = {0.5,0.5};

int main()
{
#if sourceType == 0 //==================Personal array convolution=========================

//======================================GETTING FILE READY===================================
  WriteToFile convolutionZ(sourceDir);

//=====================================Finding FFT-size===========================================
  int fftSize = audio.size() + impulse.size() - 1; //-1 because of overlapping

  //a<<=b is the same as a*=(2^b)
  int a = 1;
  while (a < fftSize) a <<= 1;
  fftSize = a;    std::cout << "fftSize: " << fftSize << std::endl;

//==========================================Setting up the arrays============================================
  std::vector<float> X(fftSize, 0);
  std::vector<float> Y(fftSize, 0);
  std::vector<float> Z(fftSize);

  memcpy(&X[0], &audio[0], audio.size() * sizeof(float));
  memcpy(&Y[0], &impulse[0], impulse.size() * sizeof(float));

#else //===================================WAV-convolution=======================================

//=========================================Getting WAV files ready================================
  ReadWAV audioX("audio.wav", sourceDir);
  ReadWAV impulseY("impulse.wav", sourceDir);
  WriteToWAV convolutionZ("convolution", sourceDir, 48000);

  audioX.readWavFile();
  impulseY.readWavFile();

//=====================================Finding FFT-size===========================================
  int fftSize = audioX.getNumSamples() + impulseY.getNumSamples() - 1; //-1 because of overlapping

  //a<<=b is the same as a*=(2^b)
  int a = 1;
  while (a < fftSize) a <<= 1;
  fftSize = a;    std::cout << "fftSize: " << fftSize << std::endl;


//==========================================Setting up the arrays============================================
  std::vector<float> X(fftSize, 0);
  std::vector<float> Y(fftSize, 0);
  std::vector<float> Z(fftSize);

  //TODO - klopt dit wel????, moet toch * sizeof(float), dan krijg ik een error??????
  memcpy(&X[0], &audioX.getSamplesL()[0], audioX.getNumSamples() * sizeof(float));
  memcpy(&Y[0], &impulseY.getSamplesL()[0], impulseY.getNumSamples() * sizeof(float));

#endif

#if convolutionState == 0 //==============FFT CONVOLUTION=========================================

  //FFT
  realfft_packed(&X[0], fftSize);
  realfft_packed(&Y[0], fftSize);

  //COMPLEX MULTIPLICATION
  Z[0] = X[0] * Y[0];
  for (int i = 2; i < fftSize; i+=2) {
    std::complex z1(X[i], X[i+1]);
    std::complex z2(Y[i], Y[i+1]);

    std::complex z = z1*z2;
    Z[i] = real(z);
    Z[i+1] = imag(z);
  }
  Z[1] = X[1]*Y[1];

  //NORMALISING
  for (int i = 0; i < fftSize; i++) Z[i] *= static_cast<float>(fftSize);

  irealfft_packed(&Z[0], fftSize);


#elif convolutionState == 1 //============FFT DECONVOLUTION======================================

  //FFT
  realfft_packed(&X[0], fftSize);
  realfft_packed(&Y[0], fftSize);

  //Adding 0.000000001 to not divide by 0 later
  for (int i = 0; i < fftSize; i++)
  {
      Y[i] += 0.00000001;
  }

  //COMPLEX MULTIPLICATION
  Z[0] = X[0] / Y[0];
  for (int i = 2; i < fftSize; i+=2) {
    std::complex z1(X[i], X[i+1]);
    std::complex z2(Y[i], Y[i+1]);

    std::complex z = z1/z2;
    Z[i] = real(z);
    Z[i+1] = imag(z);
  }
  Z[1] = X[1]/Y[1];

  //NORMALISING
  for (int i = 0; i < fftSize; i++) {
    Z[i] /= fftSize;
  }

  irealfft_packed(&Z[0], fftSize);

#else //=================================NORMAL CONVOLUTION=======================================

  for(int n = 0; n < fftSize; n++)
  {
    float sum = 0;
    for(int k = 0; k < fftSize; k++)
    {
      float a;
      if (n-k < 0 || fftSize <= n)  a = 0;
      else  a = X[n-k];

      float b;
      if (k < 0 || fftSize <= k) b = 0;
      else b = Y[k];

      sum += b * a;

    }
    Z[n] = sum;
  }

#endif

  for (int i = 0; i < fftSize; i++)
  {
    convolutionZ.write(Z[i]);
  }

  return 0;
}
