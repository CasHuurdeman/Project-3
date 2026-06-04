// Source - https://stackoverflow.com/a/64812657
// Posted by Mauricio Poppe
// Retrieved 2026-05-19, License - CC BY-SA 4.0


let width = document.getElementsByClassName("toolSection")[0].clientWidth - 200;
let height = width;

//code from https://mauriciopoppe.github.io/function-plot/
//https://app.fossa.com/projects/git%2Bgithub.com%2Fmauriciopoppe%2Finterval-arithmetic/refs/branch/master/1e83f5c49dd57e210b235ff5374aabf69ef9033c/preview?revisionScanId=94734136
const options = {
    target: '#argand',
    width,
    height,
    xAxis: {
        label: 'real',
        domain: [-2,2]
    },
    yAxis: {
        label: 'imaginary'
    },
    grid: true,
    data: [
        {
            x: "cos(t)",
            y: "sin(t)",
            fnType: 'parametric',
            graphType: 'polyline'
        },
        {
            x: "0.05*cos(t) + 1",
            y: "0.05*sin(t) + 1",
            fnType: 'parametric',
            graphType: 'polyline'
        }
    ]
}
//r * e^(i*phi) = r* (cos(phi) + i*sin(phi))

functionPlot(options)


//====================================================CALC===================================================
let currentInput = 'z = ';
const display = document.getElementById('display');
display.value = 'z = 1 + i';

function append(input) {
    currentInput += input;
    display.value = `${currentInput}`;
}

function plot(){
    calculatePoint(currentInput);

    functionPlot(options)
}

function clearDisplay() {
    currentInput = 'z = ';
    display.value = '';
}

function backspace(){
    if(currentInput.length > 4){
        currentInput = currentInput.slice(0,-1);
        console.log(currentInput);
        display.value = `${currentInput}`;
    }
}


function calculatePoint(input) {
    //cut away the 'z ='
    input.slice(3);
    console.log(input);

    //try if math.compile can make something of it, if it can its a point, if it can, its a function
    try {
        let expression = math.compile(input).evaluate();

        //differentiate between imaginary and real
        if (typeof (expression) === 'object') {
            //if complex number
            let formula =
            {
                x: "0.05*cos(t) + " + String(expression.re),
                y: "0.05*sin(t) + " + String(expression.im),
                fnType: 'parametric',
                graphType: 'polyline'
            };

            options.data[1] = (formula);
        } else {
            //if real number (on x-axis)
            let formula =
                {
                    x: "0.05*cos(t) + " + String(expression),
                    y: "0.05*sin(t)",
                    fnType: 'parametric',
                    graphType: 'polyline'
                };
            options.data[1] = (formula);
        }

        clearDisplay();
    } catch (error) {
        display.value = 'error';
    }
}

//===========================================INPUT=================================

let inputBase = document.getElementById("input-base");
let inputRadius = document.getElementById("input-r");
let inputA = document.getElementById("input-a");

let base = '1';
let radius = 1;
let a = 1;

function calculateFormula(){
    let formula =
        {
            x: String(radius) + " * cos(t *" + String(base) + " * " + String(a) +")",
            y: String(radius) + " * sin(t *" + String(base) + " * " + String(a) +")",
            fnType: 'parametric',
            graphType: 'polyline'
        };

    options.data[0] = (formula);
    functionPlot(options).draw();
}
inputBase.addEventListener("change", () => {
    base = inputBase.value;
    if(base === 'e'){
        base = Math.E;
    }
    base = Math.log(base);
    calculateFormula();
})

inputRadius.addEventListener("change", () => {
    radius = inputRadius.value;
    calculateFormula();
})

inputA.addEventListener("change", () => {
    a = inputA.value;
    calculateFormula();
})



// var input = document.querySelector('#n')
// input.addEventListener('change', () => {
//     options.data[1].x = "0.05*cos(t) + cos(" + String(input.value / 100) + "* 3.141592)";
//     options.data[1].y = "0.05*sin(t) + sin(" + String(input.value / 100) + "* 3.141592)" ;
//     functionPlot(options)
// })

