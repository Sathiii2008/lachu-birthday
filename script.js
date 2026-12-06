// PAGE NAVIGATION

function showPage(pageNumber) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById("page" + pageNumber)
        .classList.add("active");

    window.scrollTo({ top: 0, behavior: "smooth" });
}


// PAGE 1: MAILBOX

const envelope = document.getElementById("envelope");
const next1 = document.getElementById("next1");
const letterHint = document.getElementById("letterHint");

envelope.addEventListener("click", () => {
    envelope.classList.add("open");

    letterHint.innerText = "இப்படிக்கு உன் செல்ல மகள் திலகா  ❤️";

    setTimeout(() => {
        next1.classList.remove("hidden");
    }, 1200);
});

next1.addEventListener("click", () => showPage(2));


// PAGE 2: BALLOONS

const balloons = document.querySelectorAll(".balloon");
const finalWords = document.getElementById("finalWords");
const next2 = document.getElementById("next2");

let poppedCount = 0;

balloons.forEach(balloon => {

    balloon.addEventListener("click", () => {

        if (balloon.classList.contains("pop")) return;

        const word = balloon.dataset.word;

        balloon.classList.add("pop");

        const wordBox = balloon.parentElement.querySelector(".word");

        wordBox.innerText = word;

        poppedCount++;

        createHearts(8);

        if (poppedCount === 4) {

            finalWords.innerHTML =
                "HAPPY BIRTHDAY<br>MY DEAR LACHU ❤️";

            next2.classList.remove("hidden");

            createHearts(30);
        }

    });

});

next2.addEventListener("click", () => showPage(3));


// PAGE 3: PHOTO

document.getElementById("next3").addEventListener("click", () => {
    showPage(4);
});


// PAGE 4: SONG PLAYER

const song = document.getElementById("song");
const playBtn = document.getElementById("playBtn");
const record = document.querySelector(".record");

playBtn.addEventListener("click", async () => {

    if (song.paused) {
        try {
            await song.play();
            playBtn.innerText = "⏸ Pause Song";
            record.classList.add("playing");
        } catch (error) {
            alert("Please add your Neeye Neeye MP3 file!");
        }
    } else {
        song.pause();
        playBtn.innerText = "▶ Play Song";
        record.classList.remove("playing");
    }

});

song.addEventListener("ended", () => {
    playBtn.innerText = "▶ Play Song";
    record.classList.remove("playing");
});


// REPLAY

document.getElementById("replay").addEventListener("click", () => {

    song.pause();
    song.currentTime = 0;

    playBtn.innerText = "▶ Play Song";
    record.classList.remove("playing");

    envelope.classList.remove("open");
    next1.classList.add("hidden");
    letterHint.innerText = "💌 Click the envelope to open";

    balloons.forEach(balloon => {
        balloon.classList.remove("pop");
        balloon.parentElement.querySelector(".word").innerText = "";
    });

    poppedCount = 0;
    finalWords.innerHTML = "";
    next2.classList.add("hidden");

    showPage(1);

});


// FLOATING HEARTS

function createHearts(count = 1) {

    for (let i = 0; i < count; i++) {

        const heart = document.createElement("div");

        heart.className = "heart";

        const symbols = ["❤️", "💕", "💗", "🌸", "💖"];

        heart.innerText =
            symbols[Math.floor(Math.random() * symbols.length)];

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (15 + Math.random() * 20) + "px";
        heart.style.animationDuration = (3 + Math.random() * 3) + "s";

        document.getElementById("hearts").appendChild(heart);

        setTimeout(() => heart.remove(), 6500);
    }
}

setInterval(() => createHearts(), 900);