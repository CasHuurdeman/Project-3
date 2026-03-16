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
analyser.fftSize = 2048;
const bufferLength = analyser.frequencyBinCount;
const dataArray = new Uint8Array(bufferLength);

//Step 4
analyser.getByteTimeDomainData(dataArray);


//Step 5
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
    const drawVisual = requestAnimationFrame(draw);
    analyser.getByteTimeDomainData(dataArray);
    // Fill solid color
    canvasCtx.fillStyle = "rgb(200 200 200)";
    canvasCtx.fillRect(0, 0, canvas.width, canvas.height);
    // Begin the path
    canvasCtx.lineWidth = 2;
    canvasCtx.strokeStyle = "rgb(0 0 0)";
    canvasCtx.beginPath();
    // Draw each point in the waveform
    const sliceWidth = canvas.width / bufferLength;
    let x = 0;
    for (let i = 0; i < bufferLength; i++) {
        const v = dataArray[i] / 128.0;
        const y = v * (canvas.height / 2);

        if (i === 0) {
            canvasCtx.moveTo(x, y);
        } else {
            canvasCtx.lineTo(x, y);
        }

        x += sliceWidth;
    }

    // Finish the line
    canvasCtx.lineTo(canvas.width, canvas.height / 2);
    canvasCtx.stroke();
}

draw();