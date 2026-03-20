//
//
//

//======================CANVAS=====================================
const canvas = document.querySelector("#canvas1")
const ctx = canvas.getContext("2d");


//DRAW
function draw() {

    ctx.fillRect(225, 25, 100, 100);
    ctx.clearRect(245, 45, 60, 60);
    ctx.strokeRect(250, 50, 50, 50);

    ctx.beginPath();
    ctx.arc(75, 75, 50, 0, Math.PI * 2, true); // Outer circle
    ctx.moveTo(110, 75);
    ctx.arc(75, 75, 35, 0, Math.PI, false); // Mouth (clockwise)
    ctx.moveTo(65, 65);
    ctx.arc(60, 65, 5, 0, Math.PI * 2, true); // Left eye
    ctx.moveTo(95, 65);
    ctx.arc(90, 65, 5, 0, Math.PI * 2, true); // Right eye
    ctx.stroke();

}
draw();