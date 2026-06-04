// Source - https://stackoverflow.com/a/64812657
// Posted by Mauricio Poppe
// Retrieved 2026-05-19, License - CC BY-SA 4.0

let width = 350;// document.getElementsByClassName("toolSection")[0].clientWidth - 50;
let height = width;

const options = {
    target: '#polar-circle',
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
            r: 'r0 * cos(theta - gamma) + sqrt(a^2 - r0^2 * (sin(theta - gamma))^2)',
            scope: {
                a: 1,
                r0: 0,
                gamma: 0
            },
            fnType: 'polar',
            graphType: 'polyline'
        },
        // {   points: [[0,0]],
        //     fnType: 'points',
        //     graphType: 'polyline'},
        //
        // {
        //     vector: [1, 0],
        //     offset: [0, 0],
        //     graphType: 'polyline',
        //     fnType: 'vector'
        // },
        // {
        //     vector: [0.7071067811865476, 0.7071067811865476],
        //     offset: [0, 0],
        //     graphType: 'polyline',
        //     fnType: 'vector'
        // },
        // {
        //     vector: [0, 1],
        //     offset: [0, 0],
        //     graphType: 'polyline',
        //     fnType: 'vector'
        // },
        // {
        //     vector: [-0.7071067811865476, 0.7071067811865476],
        //     offset: [0, 0],
        //     graphType: 'polyline',
        //     fnType: 'vector'
        // },
        // {
        //     vector: [-1, 0],
        //     offset: [0, 0],
        //     graphType: 'polyline',
        //     fnType: 'vector'
        // }

    ]
}

const instance = functionPlot(options);


// old format
const format = instance.meta.yAxis.tickFormat()
const imaginaryFormat = function (d) {
    // new format = old format + ' i' for imaginary
    return format(d) + ' i'
}
// update format
instance.meta.yAxis.tickFormat(imaginaryFormat)
// redraw the graph
const instance = functionPlot(options);



let expression = math.compile("i*e^(1/2*pi*i)").evaluate();
console.log(expression);










//
// let input = document.querySelector('#n')
// input.addEventListener('input', () => {
//     options.data[1].x = "0.05*cos(t) + cos(" + String(input.value / 100) + "* 3.141592)";
//     options.data[1].y = "0.05*sin(t) + sin(" + String(input.value / 100) + "* 3.141592)" ;
//     functionPlot(options)
// })
//
// //TODO - e^i*phi --> is dit het belangrijkste?
// coordinates = document.querySelector('#coords')
// coordinates.addEventListener('change', () => {
//     let array = coordinates.value.match(/[+-]?\d+(\.\d+)?/g);
//     console.log(array);
//     options.data[2].x = "0.03*cos(t) +" + array[0];
//     options.data[2].y = "0.03*sin(t) +" + array[1];
//     functionPlot(options)
// })
//
// //REKENMACHINE/UI
