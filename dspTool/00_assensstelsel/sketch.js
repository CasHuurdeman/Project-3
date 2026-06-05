let impulses = [];

let magnitudes = [];
let phase = [];
//TODO - koppel aan HTML
let maxdB = 90;

const canvas1 = document.querySelector("#canvas1")
const ctx1 = canvas1.getContext("2d");

const midX = canvas1.width/2;
const midY = canvas1.height/2;


//============================================Creating the tool bounds==================================
    const Xleft = 300;
    const Ytop = 400;
    const Xright = canvas1.width - Xleft;
    const Ybottom = canvas1.height - Ytop;

    const Xsize = Xright - Xleft;
    const Ysize = Ybottom - Ytop;
//=======================================================================================================


function drawGrid(){
    const lineWidth = 7;
    ctx1.lineWidth = lineWidth;
    ctx1.strokeStyle = "rgb(0 0 0 / 50%)";
    ctx1.font = "120px serif";
    ctx1.textAlign = "center";


    ctx1.beginPath();
    ctx1.strokeRect(Xleft,Ytop, Xsize,Ysize)

    ctx1.strokeStyle = "black";
//GRID VERTICAL
    const n1 = 16;
    for (let i = 0; i < n1; i++){
        let x = i * Xsize/n1;

        ctx1.beginPath();
        ctx1.moveTo(Xleft + x, Ytop);
        ctx1.lineTo(Xleft + x, Ybottom);
        ctx1.stroke();
    }

//GRID HORIZONTAL
    const n2 = 8;
    for (let i = 0; i < n2; i++){
        let y = i * Ysize/n2;

        ctx1.beginPath();
        ctx1.moveTo(Xleft, Ytop + y);
        ctx1.lineTo(Xright, Ytop + y);
        ctx1.stroke();
    }

//Assen
    //on which value does the x-axis start?
    let start = 0;

    ctx1.lineWidth = 20;
    ctx1.beginPath();

    ctx1.moveTo(Xleft, midY);
    ctx1.lineTo(Xright, midY);

    ctx1.moveTo(Xleft + -start/16*Xsize,  Ytop);
    ctx1.lineTo(Xleft + -start/16*Xsize, Ybottom);

    ctx1.stroke();

//Numbers
    for(let i = 0; i <= n1; i++){
        let x = Xsize/n1;
        ctx1.fillText(String(i + start), x*i + Xleft, Ybottom + 100);
    }

    for(let i = 0; i <= n2; i++){
        let y = Ysize/n2;
        ctx1.fillText(String((8 - i)/4 - 1), Xleft -150, Ytop + 50 + y*i);
    }

    ctx1.textAlign = "left";
    ctx1.fillText("-->Discrete time [n]", Xleft, Ybottom + 250);
}

function drawImpulses(array){
    //clear everything to redraw
    ctx1.clearRect(0,0,canvas1.width, canvas1.height);
    drawGrid();

    ctx1.strokeStyle = "blue";
    // ctx1.fillStyle = "blue";
    ctx1.lineWidth = 30;

    for(let i = 0; i < array.length; i++){
        let x = Xleft + i * Xsize/16;
        let y = array[i] * 0.5 * Ysize;

        ctx1.beginPath();

        // console.log(y);
        ctx1.moveTo(x, midY);
        ctx1.lineTo(x, midY - y);
        ctx1.arc(x, midY - y, 25, 0, math.PI * 2, true); // Outer circle
        ctx1.stroke();
    }
}

const input = document.getElementById("impulseArray")
const button = document.getElementById("submitButton");

button.addEventListener('click', () => {
    //matches array with regex: https://stackoverflow.com/questions/17374893/how-to-extract-floating-numbers-from-strings-in-javascript
    impulses = input.value.match(/[+-]?\d+(\.\d+)?/g);
    // if(impulses.length > 16)

    drawImpulses(impulses);

    calculateFFT(impulses);

    drawSpectrum(xScaleState, yScaleState);
    drawPhase(xScaleState);
});

drawGrid();


//=============================================FOURIER TRANSFORM=============================

const canvas2 = document.querySelector("#canvas2")
const ctx2 = canvas2.getContext("2d");


function calculateFFT(impulseArray){
    magnitudes = [];
    phase = [];

    let IR = impulseArray;
    for(let i = 0; i < 2000; i++){ IR.push(0); }

    let ft = math.fft(IR);

    for(let i in ft){
        let magnitude = math.sqrt(math.square(ft[i].re) + math.square(ft[i].im));
        let arg = math.atan2(ft[i].im, ft[i].re);

        //if under -90dB, draw ar -90dB
        if(magnitude < 0.00003){ magnitude = 0.00003; }

        magnitudes.push(magnitude);
        phase.push(arg);
    }
}



//========================================DRAWING THE MAGNITUDE============================================
function drawSpectrum(xScale, yScale){
    // Source - https://stackoverflow.com/a/52112045

    ctx2.clearRect(0,0,canvas1.width, canvas1.height);
    drawSpectrumGrid();

    let magSize = magnitudes.length/2 + 1;
    let x,y;

    switch (true){
        case(xScale === 'lin' && yScale === 'amp') :

            drawLinScale();
            drawAmpScale();

            if(magnitudes.length === 0){ return -1; }

            ctx2.beginPath();
            ctx2.lineWidth = '25'
            ctx2.strokeStyle = 'red';

            y = midY - (magnitudes[0] - 1) * Ysize/4;
            ctx2.moveTo(Xleft, y);
            for(let i = 1; i < magSize; i++){
                y = midY - (magnitudes[i]-1) * Ysize/4;
                x = Xleft + i/(magSize-1) * Xsize;
                ctx2.lineTo(x, y);
            }

            break;

        case(xScale === 'log' && yScale === 'amp') :

            drawLogScale();
            drawAmpScale();

            if(magnitudes.length === 0){ return -1; }

            ctx2.beginPath();
            ctx2.lineWidth = '25'
            ctx2.strokeStyle = 'red';

            y = midY - (magnitudes[0] - 1) * Ysize/4;
            ctx2.moveTo(Xleft, y);
            for(let i = 1; i < magSize; i++){
                y = midY - (magnitudes[i]-1) * Ysize/4;
                x = Xleft +  (math.log10(i/(magSize-1) * 24000) -1)/(math.log10(24000)-1) * Xsize;
                ctx2.lineTo(x, y);
            }

            break;

        case(xScale === 'lin' && yScale === 'dB') :

            drawLinScale();
            drawdBScale();

            if(magnitudes.length === 0){ return -1; }

            ctx2.beginPath();
            ctx2.lineWidth = '25'
            ctx2.strokeStyle = 'red';

            y = midY - 20*math.log10(magnitudes[0]) * (0.5*Ysize/maxdB);
            ctx2.moveTo(Xleft, y);
            for(let i = 1; i < magSize; i++){
                y = midY - 20*math.log10(magnitudes[i]) * (0.5*Ysize/maxdB);
                x = Xleft + i/(magSize-1) * Xsize;
                ctx2.lineTo(x, y);
            }

            break;

        case(xScale === 'log' && yScale === 'dB') :

            drawLogScale();
            drawdBScale();

            if(magnitudes.length === 0){ return -1; }

            ctx2.beginPath();
            ctx2.lineWidth = '25'
            ctx2.strokeStyle = 'red';

            y = midY - 20*math.log10(magnitudes[0]) * (0.5*Ysize/maxdB);
            ctx2.moveTo(Xleft, y);
            for(let i = 1; i < magSize; i++){
                y = midY - 20*math.log10(magnitudes[i]) * (0.5*Ysize/maxdB);
                //TODO - x are to spread out at the beginning
                x = Xleft +  (math.log10(i/(magSize -1) * 24000)-1)/(math.log10(24000) -1) * Xsize;
                ctx2.lineTo(x, y);
            }

            break;
    }

    ctx2.stroke();
    ctx2.strokeStyle = 'black';
}

//TODO - SCALING
//========================================DRAWING THE PHASE==============================================
function drawPhase(xScale){
    let phaseSize = phase.length/2 + 1;
    let x,y;


    if(xScale === 'lin'){
        if(phase.length === 0){ return -1; }

        ctx2.beginPath();
        ctx2.lineWidth = '25'
        ctx2.strokeStyle = "rgb(0 0 255 / 50%)";

        y = midY - phase[0] * (0.5*Ysize/math.PI);
        ctx2.moveTo(Xleft, y);
        for(let i = 1; i < phaseSize; i++){
            y = midY - phase[i] * (0.5*Ysize/math.PI);
            x = Xleft + i/(phaseSize-1) * Xsize;
            ctx2.lineTo(x, y);
        }
    }
    else{
        if(phase.length === 0){ return -1; }

        ctx2.beginPath();
        ctx2.lineWidth = '25'
        ctx2.strokeStyle = "rgb(0 0 255 / 70%)";

        y = midY - phase[0] * (0.5*Ysize/math.PI);
        ctx2.moveTo(Xleft, y);
        for(let i = 1; i < phaseSize; i++){
            y = midY - phase[i] * (0.5*Ysize/math.PI);
            x = Xleft +  (math.log10(i/(phaseSize-1) * 24000) -1)/(math.log10(24000)-1) * Xsize;
            ctx2.lineTo(x, y);
        }
    }

    ctx2.stroke();
    ctx2.strokeStyle = 'black';
}


//===================================ASSENSTELSEL======================================

function drawSpectrumGrid(){
    ctx2.lineWidth = 10;
    ctx2.font = "130px serif";
    ctx2.strokeStyle = 'black'
    ctx2.textAlign = "left";


    ctx2.beginPath();
    ctx2.strokeRect(Xleft,Ytop, Xsize,Ysize);

    drawPhaseScale();
}


//=======================================DRAW AXES===============================================
function drawLinScale(){

    const n1 = 4;
    for (let i = 0; i <= n1; i++){
        let x = i * Xsize/n1;

        ctx2.beginPath();
        ctx2.moveTo(Xleft + x, Ytop);
        ctx2.lineTo(Xleft + x, Ybottom);
        ctx2.stroke();

        ctx2.textAlign = "center";
        ctx2.fillText(String(i/4) + "*PI", Xleft + x, Ybottom + 150);
    }
}

function drawLogScale(){
    //Find the log10 of samplerate and scale to that

    const n = 10;
    const scale = math.log10(24000) - 1;

    for(let j = 0; j < scale; j++){

        let a = j/scale * Xsize;

        for (let i = 0; i < n; i++){
            let x = math.log(i)/math.log(n)  * Xsize/scale;

                ctx2.strokeStyle = "rgb(0 0 0 / 50%)";

                ctx2.beginPath();
                ctx2.moveTo(Xleft + a + x, Ytop);
                ctx2.lineTo(Xleft + a + x, Ybottom);
                ctx2.stroke();

                //Draw the numbers
                if( i === 9){
                    ctx2.textAlign = "left";
                    ctx2.fillText(String(math.pow(10, j + 2)), Xleft + a + x, Ybottom + 100);
                }

                if(Xleft + a + x > Xsize){break;}
        }
    }

    ctx2.textAlign = "left";
    ctx2.fillText("-->Frequency (Hz)", Xleft, Ybottom + 250);
}

function drawdBScale(){

    let dB = [maxdB, maxdB/2, 0, -maxdB/2, -maxdB]

    //GRID HORIZONTAL
    const n = 4;
    for (let i = 0; i <= n; i++){
        let y = i * Ysize/n;

        ctx2.beginPath();
        ctx2.moveTo(Xleft, Ytop + y);
        ctx2.lineTo(Xright, Ytop + y);
        ctx2.stroke();

        ctx2.textAlign = "right";
        ctx2.fillText(String(dB[i]), Xleft - 50, Ytop + 20 + y);
    }

    ctx2.fillStyle = 'red';
    ctx2.fillText("dB", Xleft - 50, Ytop - 130);
    ctx2.fillStyle = 'black';
}

function drawAmpScale(){

    let amp = [2, 1, 0, -1, -2]

    //GRID HORIZONTAL
    const n = 4;
    for (let i = 0; i <= n; i++){
        let y = i * Ysize/n;

        ctx2.beginPath();
        ctx2.moveTo(Xleft, Ytop + y);
        ctx2.lineTo(Xright, Ytop + y);
        ctx2.stroke();

        ctx2.textAlign = "right";
        ctx2.fillText(String(amp[i]), Xleft - 50, Ytop + 20 + y);
    }

    ctx2.fillStyle = 'red';
    ctx2.fillText("amp", Xleft - 50, Ytop - 130);
    ctx2.fillStyle = 'black';
}

function drawPhaseScale(){
    let phase = ["180°", "90°", "0°", "-90°", "-180°"]

    //GRID HORIZONTAL
    const n = 4;
    for (let i = 0; i <= n; i++){
        let y = i * Ysize/n;
        ctx2.textAlign = "left";
        ctx2.fillText(String(phase[i]), Xright + 50, Ytop + 20 + y);
    }

    ctx2.fillStyle = 'blue';
    ctx2.fillText("phase", Xright - 10, Ytop - 130);
    ctx2.fillStyle = 'black';
}


//========================================BUTTONS===================================

let xScaleState = 'lin';
let yScaleState = 'amp';
document.getElementById("dBButton").addEventListener("click", () => {
    yScaleState = 'dB'

    drawSpectrum(xScaleState, yScaleState);
    drawPhase(xScaleState);
})

document.getElementById("ampButton").addEventListener("click", () => {
    yScaleState = 'amp'

    drawSpectrum(xScaleState, yScaleState);
    drawPhase(xScaleState);

})

document.getElementById("linScaleButton").addEventListener("click", () => {
    xScaleState = 'lin'

    drawSpectrum(xScaleState, yScaleState);
    drawPhase(xScaleState);

})

document.getElementById("logScaleButton").addEventListener("click", () => {
    xScaleState = 'log'

    drawSpectrum(xScaleState, yScaleState);
    drawPhase(xScaleState);

})



//INIT
drawSpectrumGrid();
drawAmpScale();
drawLinScale();
// drawSpectrum('lin', 'amp');
