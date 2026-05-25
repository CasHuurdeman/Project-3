// Source - https://stackoverflow.com/a/64812657
// Posted by Mauricio Poppe
// Retrieved 2026-05-19, License - CC BY-SA 4.0


let currentInput = 'z = ';


let width = document.getElementsByClassName("toolSection")[0].clientWidth - 200;
let height = width;

//code from https://mauriciopoppe.github.io/function-plot/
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
            r: 'x * cos(theta - y) + sqrt(r^2 - x^2 * (sin(theta - y))^2)',
            scope: {
                r: 1,
                x: 0,
                y: 0
            },
            range: [0, Math.PI],
            fnType: 'polar',
            graphType: 'polyline'
        }
    ]
}

functionPlot(options)


//CALC

function append(input) {
    currentInput += input;
    document.getElementById('display').value = `${currentInput}`;
}

function plot(){
    calculateFormula(currentInput);

    clearDisplay();
    functionPlot(options)
}

function clearDisplay() {
    currentInput = 'z = ';
    document.getElementById('display').value = '';
}


function calculateFormula(input) {
    //cut away the 'z ='
    input.slice(3);
    console.log(input);

    //try if math.compile can make something of it, if it can its a point, if it can, its a function
    try {
        let expression = math.compile(input).evaluate();
        console.log(expression);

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

            options.data[0] = (formula);
        } else {
            //if real number (on x-axis)
            let formula =
                {
                    x: "0.05*cos(t) + " + String(expression),
                    y: "0.05*sin(t)",
                    fnType: 'parametric',
                    graphType: 'polyline'
                };
            options.data[0] = (formula);
        }

    } catch (error) {
        let expression = math.parse(" 3 + 2^(i)");

        //find ^i of ^( ... i ...)


        //bad : e + phi

        console.log("hi");

        //cases: a^x, a^ix --> dus te plotten (im) of niet te plotten
    }
}





// var input = document.querySelector('#n')
// input.addEventListener('change', () => {
//     options.data[1].x = "0.05*cos(t) + cos(" + String(input.value / 100) + "* 3.141592)";
//     options.data[1].y = "0.05*sin(t) + sin(" + String(input.value / 100) + "* 3.141592)" ;
//     functionPlot(options)
// })

