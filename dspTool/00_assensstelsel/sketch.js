let impulses = [];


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
    ctx1.lineWidth = 20;
    ctx1.beginPath();

    ctx1.moveTo(Xleft, midY);
    ctx1.lineTo(Xright, midY);

    ctx1.moveTo(Xleft + 3/16*Xsize,  Ytop);
    ctx1.lineTo(Xleft + 3/16*Xsize, Ybottom);

    ctx1.stroke();

//Numbers
    for(let i = 0; i <= n1; i++){
        let x = Xsize/n1;
        ctx1.fillText(String(i - 3), x*i + Xleft, Ybottom + 100);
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
});

drawGrid();


//=============================================FOURIER TRANSFORM=============================

const canvas2 = document.querySelector("#canvas2")
const ctx2 = canvas2.getContext("2d");


let IR = [0.2, 0.3, 0.4,0.5,0.4,0.3,0.2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];

let ft = math.fft(IR);

let magnitudes = [];
let phase = [];

for(let i in ft){
    let magnitude = math.sqrt(math.square(ft[i].re) + math.square(ft[i].im));
    let arg = math.atan2(ft[i].im, ft[i].re);
    magnitudes.push(magnitude);
    phase.push(arg);
}
console.log(magnitudes);

// for(let i = 0; i < 200; i++){
//     magnitudes.push(0);
//     phase.push(0);
// }


function drawSpectrum(xScale, yScale){
    // Source - https://stackoverflow.com/a/52112045

    let magSize = magnitudes.length;//2 + 1;
    let x,y;
    ctx2.lineWidth = '25'
    ctx2.strokeStyle = 'red';
    ctx2.beginPath();

    switch (true){
        case(xScale === 'lin' && yScale === 'amp') :


            y = midY - (magnitudes[0] - 1) * Ysize/4;
            ctx2.moveTo(Xleft, y);
            for(let i = 1; i < magSize; i++){
                y = midY - (magnitudes[i]-1) * Ysize/4;
                x = Xleft + i/(magSize-1) * Xsize;
                ctx2.lineTo(x, y);
            }

            break;

        case(xScale === 'log' && yScale === 'amp') :

            y = midY - (magnitudes[0] - 1) * Ysize/4;
            ctx2.moveTo(Xleft, y);
            for(let i = 1; i < magSize; i++){
                y = midY - (magnitudes[i]-1) * Ysize/4;
                x = Xleft +  math.log10(i/(magSize-1) * 24000)/math.log10(24000) * Xsize;
                ctx2.lineTo(x, y);
            }

            break;

        case(xScale === 'lin' && yScale === 'dB') :

            y = midY - 20*math.log10(magnitudes[0]) * Ysize/90;
            ctx2.moveTo(Xleft, y);
            for(let i = 1; i < magSize; i++){
                y = midY - 20*math.log10(magnitudes[i]) * Ysize/90;
                x = Xleft + i/(magSize-1) * Xsize;
                ctx2.lineTo(x, y);
            }

            break;

        case(xScale === 'log' && yScale === 'dB') :

            y = midY - 20*math.log10(magnitudes[0]) * Ysize/90;
            ctx2.moveTo(Xleft, y);
            for(let i = 1; i < magSize; i++){
                y = midY - 20*math.log10(magnitudes[i]) * Ysize/90;
                x = Xleft +  math.log10(i/(magSize-1) * 24000)/math.log10(24000) * Xsize;
                ctx2.lineTo(x, y);
            }

            break;
    }

    ctx2.stroke();
    ctx2.strokeStyle = 'black'
}

drawSpectrum('lin', 'amp');


//ASSENSTELSEL

function drawSpectrumGrid(){
    const lineWidth = 10;
    ctx2.lineWidth = lineWidth;
    ctx2.font = "130px serif";
    ctx2.textAlign = "left";


    ctx2.beginPath();
    ctx2.strokeRect(Xleft,Ytop, Xsize,Ysize);


    drawAmplitude();
    // drawLogScale();
    // drawdBScale()
    drawLinScale();
}

function drawLinScale(){
    const n1 = 4;
    for (let i = 0; i <= n1; i++){
        let x = i * Xsize/n1;

        ctx2.beginPath();
        ctx2.moveTo(Xleft + x, Ytop);
        ctx2.lineTo(Xleft + x, Ybottom);
        ctx2.stroke();

        ctx2.textAlign = "left";
        ctx2.fillText(String(i/4) + "*PI", Xleft + x, Ybottom + 150);
    }
}


function drawLogScale(){
   //Find the log10 of samplerate and scale to that

    const n = 11;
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
                if( i === 10){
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
    let dB = [-90, -45, 0, -45, -90]

    //GRID HORIZONTAL
    const n = 4;
    for (let i = 0; i <= n; i++){
        let y = i * Ysize/n;

        ctx2.beginPath();
        ctx2.moveTo(Xleft, Ytop + y);
        ctx2.lineTo(Xright, Ytop + y);
        ctx2.stroke();

        ctx2.textAlign = "right";
        ctx2.fillText(String(dB[i]), Xleft - 50, Ytop + 50 + y);
    }

    ctx2.fillText("dB", Xleft - 50, Ytop - 100);
}

function drawAmplitude(){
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
        ctx2.fillText(String(amp[i]), Xleft - 50, Ytop + 50 + y);
    }

    ctx2.fillText("dB", Xleft - 50, Ytop - 100);
}



drawSpectrumGrid();