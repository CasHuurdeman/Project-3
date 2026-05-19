#include <iostream>
#include "sine.h"
#include "writeToFile.h"
#include "testSignal.h"
#include <complex>
#include "filters.h"


int main() {

  int samplerate = 48000;
  const int halfSamplerate = samplerate / 2;

  Sine osc{0};
  osc.prepare(samplerate);
  // PieterFilter filter;
  // filter.setCoefficient(0.5f);
  LPF filter;


  const std::string sourcePath = SOURCE_DIR;
  WriteToFile fileWriter(sourcePath);


  for (int i = 0; i < halfSamplerate; i++) {
    osc.setFrequency(static_cast<float>(i));
    double highestSample = 0.0f;

    //TODO - use complex signals to always find the top?
    for (int j = 0; j < (200*(halfSamplerate/(1 + i))); j++) {
      double currentSample = fabs(filter.process(osc.genNextSample()));

      if (currentSample > highestSample) {
        highestSample = currentSample;
      }
    }
    fileWriter.write(highestSample);
  }

  return 0;
}
