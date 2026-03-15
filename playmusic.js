let audio = new Audio("KhKvFsk7wLc.mp3");
audio.loop = true;

let play = document.getElementById("play");
function playMusic() {
    audio.play();
}
play.addEventListener("click", playMusic);

let stop = document.getElementById("stop");
function stopMusic() {
    audio.pause();
}
stop.addEventListener("click", stopMusic);