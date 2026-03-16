//
//
//


//==========================================================
const audioContext = new AudioContext();
const gainNode = audioContext.createGain();
const pannerOptions = { pan: 0 };
const panner = new StereoPannerNode(audioContext, pannerOptions);

// get the audio element
const audioElement = document.querySelector("audio");
const volumeControl = document.querySelector("#volume");
const pannerControl = document.querySelector("#panner");

// pass it into the audio context
const track = audioContext.createMediaElementSource(audioElement);


//==========================================================
// track.connect(audioContext.destination);
// track.connect(gainNode).connect(audioContext.destination);
track.connect(gainNode).connect(panner).connect(audioContext.destination);


// Select our play button
const playButton = document.querySelector("button");

playButton.addEventListener("click", () => {
    // Check if context is in suspended state (autoplay policy)
    if (audioContext.state === "suspended") {
        audioContext.resume();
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

audioElement.addEventListener("ended", () => {
    playButton.dataset.playing = "false";
});

volumeControl.addEventListener("input", () => {
    gainNode.gain.value = volumeControl.value;
});

pannerControl.addEventListener("input", () => {
    panner.pan.value = pannerControl.value;
});