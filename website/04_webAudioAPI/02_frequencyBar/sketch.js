//
//
//


//Step 1
const audioCtx = new AudioContext();
const analyser = audioCtx.createAnalyser();

const canvas = document.querySelector("#canvas1")
const canvasCtx = canvas.getContext("2d");


//Step 2
const audioElement = document.querySelector("audio");
const track = audioCtx.createMediaElementSource(audioElement);
track.connect(analyser).connect(audioCtx.destination);

//Step 3
analyser.fftSize = 256;
const bufferLength = analyser.frequencyBinCount;
const dataArray = new Uint8Array(bufferLength);


//Step 5
// dont really need this
canvasCtx.clearRect(0, 0, canvas.width, canvas.canvas);



//ADD PLAYBUTTON
const playButton = document.querySelector("button");
playButton.addEventListener("click", () => {
    // Check if context is in suspended state (autoplay policy)
    if (audioCtx.state === "suspended") {
        audioCtx.resume();
    }
    // Play or pause track depending on state
    if (playButton.dataset.playing === "false") {
        audioElement.play();
        playButton.dataset.playing = "true";
    } else if (playButton.dataset.playing === "true") {
        audioElement.pause();
        playButton.dataset.playing = "false";
    }
});

//DRAW
function draw() {
    //OM DE DRAW TE LATEN LOOPEN
    const drawVisual = requestAnimationFrame(draw);

    analyser.getByteFrequencyData(dataArray);

    canvasCtx.fillStyle = "rgb(0 0 0)";
    canvasCtx.fillRect(0, 0, canvas.width, canvas.height);

    const barWidth = (canvas.width / bufferLength);
    let barHeight;
    let x = 0;

    for (let i = 0; i < bufferLength; i++) {
        barHeight = dataArray[i] / 2;

        canvasCtx.fillStyle = `rgb(${barHeight + 100} 50 50)`;
        canvasCtx.fillRect(x, canvas.height - barHeight / 1.2, barWidth, barHeight);

        x += barWidth + 1;
    }
}
draw();