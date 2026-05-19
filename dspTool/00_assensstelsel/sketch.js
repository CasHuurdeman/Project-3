let impulses = [];


const canvas = document.querySelector("#canvas1")
const ctx = canvas.getContext("2d");

const midX = canvas.width/2;
const midY = canvas.height/2;


//============================================Creating the tool bounds==================================
    const Xleft = 300;
    const Ytop = 400;
    const Xright = canvas.width - Xleft;
    const Ybottom = canvas.height - Ytop;

    const Xsize = Xright - Xleft;
    const Ysize = Ybottom - Ytop;
//=======================================================================================================


function drawGrid(){
    const lineWidth = 7;
    ctx.lineWidth = lineWidth;
    ctx.strokeStyle = "rgb(0 0 0 / 50%)";
    ctx.font = "120px serif";
    ctx.textAlign = "center";


    ctx.beginPath();
    ctx.strokeRect(Xleft,Ytop, Xsize,Ysize)

    ctx.strokeStyle = "black";
//GRID VERTICAL
    const n1 = 16;
    for (let i = 0; i < n1; i++){
        let x = i * Xsize/n1;

        ctx.beginPath();
        ctx.moveTo(Xleft + x, Ytop);
        ctx.lineTo(Xleft + x, Ybottom);
        ctx.stroke();
    }

//GRID HORIZONTAL
    const n2 = 8;
    for (let i = 0; i < n2; i++){
        let y = i * Ysize/n2;

        ctx.beginPath();
        ctx.moveTo(Xleft, Ytop + y);
        ctx.lineTo(Xright, Ytop + y);
        ctx.stroke();
    }

//Assen
    ctx.lineWidth = 20;
    ctx.beginPath();

    ctx.moveTo(Xleft, midY);
    ctx.lineTo(Xright, midY);

    ctx.moveTo(Xleft + 3/16*Xsize,  Ytop);
    ctx.lineTo(Xleft + 3/16*Xsize, Ybottom);

    ctx.stroke();

//Numbers
    for(let i = 0; i <= n1; i++){
        let x = Xsize/n1;
        ctx.fillText(String(i - 3), x*i + Xleft, Ybottom + 100);
    }

    for(let i = 0; i <= n2; i++){
        let y = Ysize/n2;
        ctx.fillText(String((8 - i)/4 - 1), Xleft -150, Ytop + 50 + y*i);
    }

    ctx.textAlign = "left";
    ctx.fillText("-->Discrete time [n]", Xleft, Ybottom + 250);
}

function drawImpulses(array){
    //clear everything to redraw
    ctx.clearRect(0,0,canvas.width, canvas.height);
    drawGrid();

    ctx.strokeStyle = "blue";
    // ctx.fillStyle = "blue";
    ctx.lineWidth = 30;

    for(let i = 0; i < array.length; i++){
        let x = Xleft + i * Xsize/16;
        let y = array[i] * 0.5 * Ysize;

        ctx.beginPath();

        // console.log(y);
        ctx.moveTo(x, midY);
        ctx.lineTo(x, midY - y);
        ctx.arc(x, midY - y, 25, 0, Math.PI * 2, true); // Outer circle
        ctx.stroke();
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


//====================================================================================================
//
// function drawGrid(){
//     const lineWidth = 15;
//     ctx.lineWidth = lineWidth;
//     ctx.font = "100px serif";
//     ctx.textAlign = "center";
//
//
//     ctx.beginPath();
//     ctx.moveTo(midX, 0)
//     ctx.lineTo(midX, canvas.height);
//     ctx.moveTo(0, midY);
//     ctx.lineTo (canvas.width, midY);
//     ctx.stroke();
//
//     const size = 4
//     for(let i = 0; i <= size; i++)
//     {
//         let y = canvas.height/size;
//         ctx.fillRect(0, y*i, canvas.width, 1);
//         ctx.fillRect(midX - 50, y*i - lineWidth/2, 100, lineWidth);
//         ctx.fillText(String(i - size/2), midX + 50, y*i + 100);
//
//         let x = canvas.width/size;
//         ctx.fillRect(x*i - lineWidth/2, midY - 50, lineWidth, 100)
//         ctx.fillRect(x*i, 0, 1, canvas.height);
//         ctx.fillText(String(i - size/2), x*i + 50, midY + 100);
//     }
//
// }
//
// drawGrid();
//
//
// function sine(x, freq){
//     return 1/4 * canvas.height * Math.sin(x * 2 * Math.PI * (freq/canvas.width));
// }
//
// console.log(sine(0.25));
//
// function drawFunction(){
//     ctx.moveTo(midX,midY);
//     for(let i = 0; i < 2500; i++)
//     {
//         console.log(i, sine(i));
//         ctx.lineTo(i + midX, sine(i, 5) +midY);
//     }
//     ctx.stroke();
// }
// drawFunction();

