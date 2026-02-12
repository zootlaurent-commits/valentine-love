function calculateLove() {

    let name1 = document.getElementById("name1").value.trim();
    let name2 = document.getElementById("name2").value.trim();

    if (name1 === "" || name2 === "") {
        alert("Please enter both names ❤️");
        return;
    }

    // Play background music
    let music = document.getElementById("bgMusic");
    music.play();

    // Romantic percentage
    let lovePercent = Math.floor(Math.random() * 16) + 85;

    let result = document.getElementById("result");
    let message = document.getElementById("message");

    result.innerHTML = `${name1} ❤️ ${name2} = ${lovePercent}% Compatible!`;
    message.innerHTML = "Warning: Extreme love detected 💕 This connection is unstoppable!";

    result.classList.add("show");
    message.classList.add("show");

    createHearts();
}

function createHearts() {

    const heartContainer = document.querySelector(".heart-container");

    for (let i = 0; i < 15; i++) {
        let heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "💖";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = "70vh";

        heartContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 3000);
    }
}