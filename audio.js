
// DT SOUND — ORIGINAL RUNWAY MUSIC

let context = null;
let master = null;
let timer = null;
let playing = false;
let step = 0;
let nextTime = 0;

const BPM = 122;
const INTERVAL = 60 / BPM / 4;

const bassNotes = [
    36, 36, 43, 36,
    39, 39, 46, 39,
    34, 34, 41, 34,
    38, 38, 45, 38
];

const melody = [
    60, 67, 63, 70,
    58, 65, 62, 69
];

function frequency(note) {
    return 440 * Math.pow(2, (note - 69) / 12);
}

function tone(time, note, duration, volume, type) {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const filter = context.createBiquadFilter();

    oscillator.type = type;
    oscillator.frequency.value = frequency(note);

    filter.type = "lowpass";
    filter.frequency.value = type === "sawtooth" ? 650 : 2200;

    gain.gain.setValueAtTime(.001, time);
    gain.gain.exponentialRampToValueAtTime(
        volume, time + .015
    );
    gain.gain.exponentialRampToValueAtTime(
        .001, time + duration
    );

    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(master);

    oscillator.start(time);
    oscillator.stop(time + duration + .02);
}

function kick(time) {
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = "sine";

    oscillator.frequency.setValueAtTime(120, time);
    oscillator.frequency.exponentialRampToValueAtTime(
        42, time + .16
    );

    gain.gain.setValueAtTime(.65, time);
    gain.gain.exponentialRampToValueAtTime(
        .001, time + .20
    );

    oscillator.connect(gain);
    gain.connect(master);

    oscillator.start(time);
    oscillator.stop(time + .22);
}

function percussion(time, duration, volume, cutoff) {
    const size = Math.floor(context.sampleRate * duration);

    const buffer = context.createBuffer(
        1, size, context.sampleRate
    );

    const samples = buffer.getChannelData(0);

    for (let i = 0; i < size; i++) {
        samples[i] = Math.random() * 2 - 1;
    }

    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const gain = context.createGain();

    source.buffer = buffer;

    filter.type = "highpass";
    filter.frequency.value = cutoff;

    gain.gain.setValueAtTime(volume, time);
    gain.gain.exponentialRampToValueAtTime(
        .001, time + duration
    );

    source.connect(filter);
    filter.connect(gain);
    gain.connect(master);

    source.start(time);
    source.stop(time + duration);
}

function scheduleBeat(time, index) {
    if (index % 4 === 0) {
        kick(time);
    }

    if (index % 4 === 2) {
        percussion(time, .075, .11, 6500);
    }

    if (index % 8 === 4) {
        percussion(time, .13, .17, 1800);
    }

    if (index % 2 === 0) {
        tone(
            time,
            bassNotes[Math.floor(index / 2) % bassNotes.length],
            .19,
            .13,
            "sawtooth"
        );
    }

    if (index % 4 === 2) {
        tone(
            time,
            melody[Math.floor(index / 4) % melody.length],
            .35,
            .05,
            "triangle"
        );
    }
}

function scheduler() {
    while (playing && nextTime < context.currentTime + .15) {
        scheduleBeat(nextTime, step);
        nextTime += INTERVAL;
        step++;
    }
}

export async function toggleMusic() {
    const button = document.querySelector("#musicToggle");

    if (playing) {
        playing = false;

        clearInterval(timer);
        master.gain.setTargetAtTime(0, context.currentTime, .04);

        button.textContent = "♫ Música";
        button.setAttribute("aria-pressed", "false");

        return;
    }

    try {
        if (!context) {
            const AudioContextClass =
                window.AudioContext || window.webkitAudioContext;

            if (!AudioContextClass) {
                throw new Error("Audio no compatible");
            }

            context = new AudioContextClass();
            master = context.createGain();

            const compressor = context.createDynamicsCompressor();

            master.gain.value = .15;
            master.connect(compressor);
            compressor.connect(context.destination);
        }

        await context.resume();

        master.gain.setTargetAtTime(
            .15, context.currentTime, .08
        );

        playing = true;
        nextTime = context.currentTime + .05;
        step = 0;

        timer = setInterval(scheduler, 25);
        scheduler();

        button.textContent = "Ⅱ Pausar música";
        button.setAttribute("aria-pressed", "true");

    } catch (error) {
        button.textContent = "Audio no disponible";
        console.warn(error);
    }
}
