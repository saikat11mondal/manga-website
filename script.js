
const manganame ="vagabond";
const titleElement = document.getElementById("manga-title");
titleElement.textContent =manganame



const quote = [
    "The ultimate aim of martial arts is not having to use them.",
    "You must understand that there is more than one path to the top of the mountain.",
    "Do not regret what you have done.",
    "Become stronger than yesterday."
];

const quoteButton = document.getElementById("qbutton");
const quoteDisplay = document.getElementById("qd");

function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quote.length);

    quoteDisplay.textContent = quote[randomIndex];
}

quoteButton.addEventListener("click", generateQuote);
