//
//
//

const audioCtx = new AudioContext();
const analyser = audioCtx.createAnalyser();

//======================CANVAS=====================================
const canvas = document.querySelector("#canvas1")
const ctx = canvas.getContext("2d");


//=============================INIT UNIT SAMPLE===================================
let array1 = new Float32Array([0, 0, 1, 0, 0, 0, 0, 0, 0, 0]);
let unitSample = audioCtx.createBuffer(
    1,
    10,
    audioCtx.sampleRate
)
unitSample.copyToChannel(array1, 0, 0);

//=============================INIT UNIT STEP========================================
let array2 = new Float32Array([0, 0, 1, 1, 1, 1, 1, 1, 1, 1]);
let unitStep = audioCtx.createBuffer(
    1,
    10,
    audioCtx.sampleRate
)
unitStep.copyToChannel(array2, 0, 0);


analyser.fftSize = 32;
const bufferLength = analyser.frequencyBinCount;
const dataArray = new Float32Array(bufferLength);
analyser.getFloatTimeDomainData(dataArray);

console.log(dataArray);


//
// //DRAW
// function draw() {
//
//     drawPlot();
//
//     drawUnitSample();
//
// }
// draw();
//
//
// function drawPlot(){
//     ctx.font = "Arial";
//     let margin = 50;
//
//     ctx.beginPath();
//     ctx.moveTo(margin, canvas.height - margin);
//     ctx.lineTo(canvas.width - margin , canvas.height - margin);
//     ctx.stroke();
//
//     for(let i = 0; i < 11; i++)
//     {
//
//         //TODO - make this into a grid?
//         let x = margin + i * ((canvas.width - 2*margin)/10);
//         let y = canvas.height - (margin-15);
//
//         ctx.fillText((i-2).toString(),x,y);
//
//         if(i === 2)
//         {
//             ctx.strokeStyle = "rgb(255 0 0)";
//             ctx.moveTo(x,canvas.height - margin);
//             ctx.lineTo(x, margin);
//             ctx.stroke();
//         }
//     }
// }
//
// function drawUnitSample() {
//
// }