let eq, soundFile
let eqBandIndex = 0;
let eqBandNames = ['lows', 'mids', 'highs'];

function preload() {
    soundFormats('mp3', 'ogg');
    soundFile = loadSound('sound');
}

function setup() {
    let cnv = createCanvas(100, 100);
    cnv.mousePressed(toggleSound);

    eq = new p5.EQ(eqBandNames.length);
    soundFile.disconnect();
    eq.process(soundFile);
}

function draw() {
    background(30);
    noStroke();
    fill(255);
    textAlign(CENTER);
    text('filtering ', 50, 25);

    fill(255, 40, 255);
    textSize(26);
    text(eqBandNames[eqBandIndex], 50, 55);

    fill(255);
    textSize(9);

    if (!soundFile.isPlaying()) {
        text('tap to play', 50, 80);
    } else {
        text('tap to filter next band', 50, 80)
    }
}

function toggleSound() {
    if (!soundFile.isPlaying()) {
        soundFile.play();
    } else {
        eqBandIndex = (eqBandIndex + 1) % eq.bands.length;
    }

    for (let i = 0; i < eq.bands.length; i++) {
        eq.bands[i].gain(0);
    }
    // filter the band we want to filter
    eq.bands[eqBandIndex].gain(-40);
}