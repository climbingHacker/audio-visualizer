const file = document.getElementById("file"); // file uploader
const audio = document.getElementById("audio"); // you play audio through this
const canvas = document.getElementById("canvas"); // the tag we draw our visualizer to
canvas.width = canvas.clientWidth; // make it round not ovel
canvas.height = canvas.clientHeight;
const ctx = canvas.getContext("2d"); // allows us to draw to the canvas
file.onchange = () => { // makes the function run whenever you upload a file
    if (!file.files.length) return; // only run if a file was selected

    audio.src = URL.createObjectURL(file.files[0]); // turn your audio into usable data for your script
};
let audioCtx; // lets us interact with the browser's audio
let analyzer; // the audio analyzer!
let data; // frequency data
audio.onplay = () => { // upon playing the song
    if (!audioCtx) { // make sure everything is only initialized once
        audioCtx = new AudioContext(); // if the browser-audio connection doesn't exist, create it!

        const source = audioCtx.createMediaElementSource(audio); // audio source
        analyzer = audioCtx.createAnalyser();

        source.connect(analyzer); // connect analyzer to the audio 
        analyzer.connect(audioCtx.destination); // send to your speakers

        analyzer.fftSize = 8192; // scary fast fourier transform, the math that lets this happen
        analyzer.smoothingTimeConstant = 0.1;
        data = new Uint8Array(analyzer.frequencyBinCount); // array of frequencies!

        draw();
    }

    audioCtx.resume();
};
function draw() { // define a function called 'draw'
    analyzer.getByteFrequencyData(data);

    ctx.clearRect(0, 0, canvas.width, canvas.height); // clear any other rectangles

    const barWidth = canvas.width / data.length; // define a bar width
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 50;
    const freqsWithAudio = Math.floor(data.length * 0.7); // most high freqs not populated in normal music ;)
    for (let i = 0; i < freqsWithAudio; i++) { // loop through all frequencies in our data
        const height = (data[i] / 255) * canvas.height/4;
        ctx.fillStyle = `hsl(${i / freqsWithAudio * 360 + 5}, 80%, 60%)`;
        ctx.save();
        ctx.translate(centerX, centerY); // move pivot point to center

        const angle = (i / freqsWithAudio) * (Math.PI * 2);
        ctx.rotate(angle);
        ctx.fillRect(
        -barWidth / 2, // Centers the bar's width on the angle line
        radius,        // Starts at the edge of the inner circle
        barWidth - 1,
        height
        ); // create one bar!
        
        ctx.restore();
    }
    requestAnimationFrame(draw);
}
