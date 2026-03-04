//
//
//

//===============================================P5.JS INSTANCES===============================
// Run first p5 instance
new p5(sketch1);
// Run second p5 instance
new p5(sketch2);

//=================================================SKETCH 1=====================================
function sketch1(p) {
    p.setup = function () {
        let canvas =  p.createCanvas(720, 200);
        canvas.parent('sketchContainer1');
        p.background("darkgrey");
    };


    p.draw = function () {

    };
}


//=================================================SKETCH 2=====================================
function sketch2(p) {
    p.setup = function () {
        let canvas =  p.createCanvas(720, 200);
        canvas.parent('sketchContainer2');
        p.background("grey");
    };


    p.draw = function () {

    };
}




// function setup() {
//  // put setup code here
//     let canvas = createCanvas(300, 300);
//     canvas.parent('sketchContainer1');
// }
//
// function draw() {
//   // put drawing code here
//     clear();
//     background(255, 0, 0);
// }
