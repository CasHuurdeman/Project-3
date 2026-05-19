//
//
//

//======================CANVAS=====================================
const canvas = document.querySelector("#canvas1")
const ctx = canvas.getContext("2d");


//DRAW
function draw() {

    ctx.fillStyle = "orange";
    ctx.strokeStyle = "rgb(255 0 0 / 50%)";

    ctx.lineWidth = 10;
    ctx.fillRect(2250.5, 250.5, 1000, 1000);
    ctx.clearRect(2450.5, 450.5, 600, 600);
    ctx.strokeRect(2500.5, 500.5, 500, 500);


    //TO MAKE A HOLE, DRAW ANTI CLOCKWISE
    ctx.beginPath();
    ctx.arc(750, 750, 500, 0, Math.PI * 2, true); // Outer circle
    ctx.moveTo(1230, 750);
    ctx.arc(750, 750, 480, 0, Math.PI * 2, false); // Outer circle
    ctx.fill();

    ctx.moveTo(1100, 750);
    ctx.arc(750, 750, 350, 0, Math.PI, false); // Mouth (clockwise)
    ctx.moveTo(650, 650);
    ctx.arc(600, 650, 50, 0, Math.PI * 2, true); // Left eye
    ctx.moveTo(950, 650);
    ctx.arc(900, 650, 50, 0, Math.PI * 2, true); // Right eye
    ctx.stroke();


    //TRIANGLE

    ctx.beginPath();
    let triangle = new Path2D;
    triangle.moveTo(750, 500);
    triangle.lineTo(1000, 750);
    triangle.lineTo(1000, 250);

    ctx.fill(triangle);



        for (let i = 0; i < 6; i++) {
            for (let j = 0; j < 6; j++) {
                ctx.fillStyle = `rgb(${Math.floor(255 - 42.5 * i)} ${Math.floor(
                    255 - 42.5 * j,
                )} 0)`;
                ctx.fillRect(j * 25, i * 25, 25, 25);
            }
        }
}
draw();