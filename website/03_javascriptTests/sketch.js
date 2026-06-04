
const canvasWidth = 400;
const canvasHeight = 400;

const circleX = canvasWidth / 2;
const circleY = canvasHeight / 2 + 20;
const circleRadius = canvasWidth/2 - 50;

let v1;
let v2;


//Making a table for the amount of angles to draw
let inputMax = document.getElementById('slider').max;
let numAngleTable = [];

for(let i = 0; i < inputMax; i++){
    let a = 10;
    let b = a/2 + 1;

    if(i < a){ numAngleTable.push(i + 4) }
    else numAngleTable.push(Math.pow(2, (i - b)));
}

function setup() {
    createCanvas(canvasWidth, canvasHeight);
    angleMode(DEGREES);
}

function draw(){
    clear();
    background(135, 206, 235);

//====================================Drawing the circle================================================
    stroke("black");
    strokeWeight(2);

    fill("white");
    circle(circleX, circleY, 2 * circleRadius);

    fill("black");
    circle(circleX, circleY, 5);

    v1 = drawVectorLine(circleX + circleRadius, circleY, circleX, circleY);

//=====================================Drawing the polygon=========================================
    //look up the values in the table
    let input = document.getElementById('slider').value;
    let numAngles = numAngleTable[input];

    stroke("red");
    fill("red");

    let prevXCoord = circleX + circleRadius;
    let prevYCoord = circleY;

    for(let i = 0; i < numAngles + 1; i++){ //numAngles + 1 to make it draw the last line
        let angle = i/numAngles * 2 * Math.PI;
        let xCoord = circleX + circleRadius * Math.cos(angle);
        let yCoord = circleY - circleRadius * Math.sin(angle);

        //draw all angles
        circle(xCoord, yCoord ,Math.ceil(5/i ));

        //draw one line from circle mid to first angle point
        if(i === 1){
            // line(circleX, circleY, xCoord, yCoord);

            push();
            stroke("blue");
            fill("blue");
            v2 = drawVector(prevXCoord, prevYCoord, xCoord, yCoord, 80);
            pop();

            prevXCoord = xCoord;
            prevYCoord = yCoord;
        }

        //draw lines between angles, if more than 130, theyre not visible, so to prevent leg, stop drawing them
        else if(i < 130){
            line(prevXCoord, prevYCoord, xCoord, yCoord);
            prevXCoord = xCoord;
            prevYCoord = yCoord;
        }

    }

    //===============================Drawing the angle and line=================================

        //Draw angle between vectors
    stroke("black")
    fill("black");
    strokeWeight(1);
    // Display the angle in degrees.
    let angleDeg = round(v1.angleBetween(v2), 2);
    //cheating a bit here
    if(input > inputMax - 3){
        angleDeg = 90;
    }
    text(`${angleDeg}°`, 310, 215);

}

function drawVector(x1, y1, x2, y2, add){

    push();
    let vector = createVector(x2 - x1, y2 - y1);
    translate(x1, y1);

    //make vector longer (statically)
    let factor = (vector.mag(vector) + add) / vector.mag(vector);
    vector.mult(factor);

    line(0, 0, vector.x, vector.y);

    rotate(vector.heading());
    let arrowSize = 7;
    translate(vector.mag() - arrowSize, 0);
    triangle(0, arrowSize / 2, 0, -arrowSize / 2, arrowSize, 0);
    pop();

    return vector;
}

function drawVectorLine(x1, y1, x2, y2){

    let vector = createVector(x2 - x1, y2 - y1);
    line(x1, y1, x2, y2, 1);

    return vector;
}

//
// function draw() {
//     background(200);
//
//     // Create p5.Vector objects.
//     let v1 = createVector(30, 0);
//     let v2 = createVector(10, 60);
//
//     // Draw the red arrow.
//     drawArrow(v1, 'red');
//
//     // Draw the blue arrow.
//     drawArrow(v2, 'blue');
//
//     // Use degrees.
//     angleMode(DEGREES);
//
//     // Display the angle in degrees.
//     let angle = round(v1.angleBetween(v2), 2);
//     text(`Degrees: ${angle}`, 20, 35);
// }
//
// // Draws an arrow between two vectors.
// function drawArrow(vec, myColor) {
//     push();
//     stroke(myColor);
//     strokeWeight(3);
//     fill(myColor);
//     translate(50, 50);
//     line(0, 0, vec.x, vec.y);
//     pop();
// }




// function draw(){
//     clear();
//     background(135, 206, 235);
//
//     let input = document.getElementById('slider').value;
//     let angle = input/100 * Math.PI;
//
//     let xCoord = circleX + circleRadius * Math.cos(angle);
//     let yCoord = circleY - circleRadius * Math.sin(angle);
//
// //Drawing the circle
//     stroke("black");
//     strokeWeight(2);
//
//     fill("white");
//     circle(circleX, circleY, 2 * circleRadius);
//
//     fill("black");
//     circle(circleX, circleY, 5);
//
//     // line(circleX ,circleY , circleX + circleRadius, circleY);
//
// //Red dot and attached lines
// //     line(circleX,circleY,xCoord,yCoord);
//
//     stroke("red");
//     fill("red");
//     circle(xCoord, yCoord ,5);
//
//     line(circleX + circleRadius, circleY, xCoord, yCoord);
//
// }
