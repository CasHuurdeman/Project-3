//
//
//

//===============================================P5.JS INSTANCES===============================
// Run first p5 instance
new p5(sketch1);
// // Run second p5 instance
// new p5(sketch2);

//=================================================SKETCH 1=====================================

function sketch1(p) {

let osc;

    p.setup = function () {
        let canvas = p.createCanvas(720, 200);
        canvas.parent('sketchContainer1');
        p.background("darkgrey");

        osc = new p5.Oscillator(440, "square");
        osc.disconnect();
        osc.connect(LPF);
    };


    p.draw = function () {
    };

    p.mousePressed = function () {
        //toggle the note that is playing
        if (osc.started) {
            LPF(osc.signal);
            osc.stop();
        } else {
            osc.start();
        }
    }

}

//=================================================SKETCH 2=====================================
// function sketch2(p) {
//     p.setup = function () {
//         let canvas =  p.createCanvas(720, 200);
//         canvas.parent('sketchContainer2');
//         p.background("grey");
//     };
//
//
//     p.draw = function () {
//
//     };
// }




//======================================DSP=======================================
let prevInput = 0;
function LPF(input) {
    let output = 0.5 * input + 0.5 * prevInput;
    prevInput = input;

    return output;
}
