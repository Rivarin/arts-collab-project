const logo = document.getElementById('main-logo');
const audio = document.getElementById('bgm');
const text = document.getElementById('top-text');
const iconsContainer = document.getElementById('icons-container');
const controlsContainer = document.getElementById('controls-container');
const nextBtn = document.getElementById('next-btn');

const audioTracks = [
    "Audio/Cup of Coffee.mp3",
    "Audio/Click Em Down.mp3",
    "Audio/Procrastinator ft. Teto.mp3",
    "Audio/Omicron.mp3",
    "Audio/Scrapped.mp3"
];

let currentTrackIndex = 0;

function playTrack(index) {
    currentTrackIndex = index;
    const selectedTrack = audioTracks[currentTrackIndex];
    audio.src = selectedTrack;

    const songName = selectedTrack.replace("Audio/", "").replace(/\.[^/.]+$/, "");

    audio.currentTime = 0;
    audio.play();
    text.textContent = "🎵 Currently Playing: " + songName + " 🎵";

    logo.classList.add('logo-pulsing');
    text.classList.add('text-move-center');

    iconsContainer.classList.remove('fade-in-links');
    iconsContainer.classList.add('fade-out-links');

    controlsContainer.classList.remove('fade-out-links');
    controlsContainer.classList.add('fade-in-links');
}

logo.addEventListener('click', () => {
    if (audio.paused) {
        const randomIndex = Math.floor(Math.random() * audioTracks.length);
        playTrack(randomIndex);
    } else {
        stopMusic();
    }
});

nextBtn.addEventListener('click', () => {
    let nextIndex = (currentTrackIndex + 1) % audioTracks.length;
    playTrack(nextIndex);
});

function stopMusic() {
    audio.pause();
    text.textContent = "I make games sometimes, periodically, seldomly, occasionally";
    logo.classList.remove('logo-pulsing');
    text.classList.remove('text-move-center');

    controlsContainer.classList.remove('fade-in-links');
    controlsContainer.classList.add('fade-out-links');

    iconsContainer.classList.remove('fade-out-links');
    iconsContainer.classList.add('fade-in-links');
}

audio.addEventListener('ended', () => {
    stopMusic();
});