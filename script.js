
const music = document.getElementById("backgroundMusic");
const pageFrame = document.getElementById("pageFrame");

function startMusic() {
    music.volume = 0.7;

    music.play().then(() => {
        console.log("Music started successfully!");
    }).catch(error => {
        console.error("Music error:", error);
        alert("Music could not play. Please check music/alfaz.mp3");
    });
}

function navigateTo(page) {
    console.log("Opening page:", page);

    if (pageFrame) {
        pageFrame.src = page;
    } else {
        console.error("Page iframe not found!");
    }
}
