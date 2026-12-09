const music = document.getElementById("bgMusic");
const musicButton = document.getElementById("musicToggle");

musicButton.addEventListener("click", async () => {
    if (music.paused) {
        try {
            await music.play();
            musicButton.innerHTML = "🎶 Pause Music";
        } catch (error) {
            musicButton.innerHTML = "❌ Couldn't play music";
        }
    } else {
        music.pause();
        musicButton.innerHTML = "🎵 Play Music";
    }
});