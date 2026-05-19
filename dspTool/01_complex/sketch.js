// Source - https://stackoverflow.com/a/64812657
// Posted by Mauricio Poppe
// Retrieved 2026-05-19, License - CC BY-SA 4.0


let contentsBounds = document.body.getBoundingClientRect();
let width = 400;
let height = 400;

const options = {
    target: '#polar-circle',
    width,
    height,
    // yAxis: { domain: [-1.897959183, 1.897959183] },
    // xAxis: { domain: [-3, 3] },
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
        {
            x: "0.05*cos(t) + 1",
            y: "0.05*sin(t) + 1",
            fnType: 'parametric',
            graphType: 'polyline'
        }
    ]
}

functionPlot(options)

var input = document.querySelector('#n')
input.addEventListener('change', () => {
    // options.data[1].nSamples = input.value
    functionPlot(options)
})
