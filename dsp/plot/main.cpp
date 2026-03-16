//
// Created by cashu on 12/11/2025.
//


#include "testSignal.h"
#include "writeToFile.h"
#include "writeToWAV.h"
#include "readWAV.h"

int sampleRate = 48000;
const std::string sourceDir = SOURCE_DIR;

float prevInput = 0;
float LPF(float input) {
    float output = 0.5f * input + 0.5f * prevInput;
    prevInput = input;

    return output;
}

int main()
{

    TestSignal pulse;
    TestSignal pulse2;

    WriteToFile fileWriter{sourceDir};
    // WriteToWAV wavWriter{"impulse_response", sourceDir, sampleRate};

    int size = 10;
    for (int i = 0; i < size; i++)
    {
        float signal = pulse.giveNyquist();
        signal = LPF(signal);
        fileWriter.write(signal);

        // wavWriter.write(signalL,signalR);
    }

    return 0;
}