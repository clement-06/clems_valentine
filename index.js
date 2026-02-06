const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const question = document.getElementById("question");
const response = document.getElementById("response");
const gif = document.getElementById("gif");

let noCount = 0;

yesBtn.addEventListener("click", () => {
    question.textContent = "YAYYY!!! 💖🥰";
    response.textContent = "You just made Clems the happiest person alive 😭💘";
    gif.src = "https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif";
    noBtn.style.display = "none";
    yesBtn.style.display = "none";
});

noBtn.addEventListener("mouseover", () => {
    noCount++;

    const messages = [
        "Wait… are you sure? 🥺",
        "Think again 😭",
        "My heart is breaking 💔",
        "Clems is crying now 😢",
        "Okay wow… this hurts 😭💔",
        "PLEASEEE 😩"
    ];

    question.textContent = messages[Math.min(noCount, messages.length - 1)];

    noBtn.style.position = "absolute";
    noBtn.style.left = Math.random() * 80 + "%";
    noBtn.style.top = Math.random() * 80 + "%";
});
