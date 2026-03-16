//
//
//

const audioCtx = new AudioContext();
const analyser = audioCtx.createAnalyser();
let osc = new OscillatorNode(audioCtx, {type : "sine", frequency: 1000});

//======================CANVAS=====================================
const canvas = document.querySelector("#canvas1")
const canvasCtx = canvas.getContext("2d");

osc.connect(analyser).connect(audioCtx.destination);

//ADD PLAYBUTTON
const playButton = document.querySelector("button");
console.log(playButton);
playButton.addEventListener("click", () => {

    if (audioCtx.state === "suspended") audioCtx.resume();

    // Play or pause track depending on state
    if (playButton.dataset.playing === "false") {
        osc.start();
        playButton.dataset.playing = "true";
    } else if (playButton.dataset.playing === "true") {
        osc.stop();

        osc = new OscillatorNode(audioCtx, {type : "sine", frequency: 500});
        osc.connect(analyser).connect(audioCtx.destination);
        playButton.dataset.playing = "false";
    }
});


analyser.fftSize = 32768;
const bufferLength = analyser.frequencyBinCount;
const dataArray = new Uint8Array(bufferLength);


//DRAW
function draw() {
    const drawVisual = requestAnimationFrame(draw);

    analyser.getByteFrequencyData(dataArray);

    canvasCtx.fillStyle = "rgb(0 0 0)";
    canvasCtx.fillRect(0, 0, canvas.width, canvas.height);

    const barWidth = (canvas.width / bufferLength);
    let barHeight;
    let x = 0;

    for (let i = 0; i < bufferLength; i++) {
        barHeight = dataArray[i] / 2;

        canvasCtx.fillStyle = "white" //`rgb(${barHeight + 200} 50 50)`;
        canvasCtx.fillRect(x, canvas.height - barHeight / 2, barWidth, barHeight);

        x += barWidth;
    }
}
draw();