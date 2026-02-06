const guessInput = document.querySelector(".guess");
const checkBtn = document.querySelector(".check");
const message = document.querySelector(".message");
const scoreEl = document.querySelector(".score span");
const numberBox = document.querySelector(".number");
const againBtn = document.querySelector(".again");
const highscoreEl = document.querySelector(".highscore span");
let secretNumber = Math.trunc(Math.random() * 10) + 1;
let score = 10;
let highscore = 0;
checkBtn.addEventListener("click", function () {
    const guess = Number(guessInput.value);
    if (!guess) {
        message.textContent = "Введите число!";
        return;
    }
    if (guess === secretNumber) {
        message.textContent = "Congrats!";
        numberBox.textContent = secretNumber;
        document.body.style.backgroundColor = "#60b347";
        if (score > highscore) {
            highscore = score;
            highscoreEl.textContent = highscore;
        }
        return;
    }
    if (score > 1) {
        message.textContent = guess > secretNumber ? "Too high!" : "Too low!";
        score--;
        scoreEl.textContent = score;
    } else {
        message.textContent = "You lose! =(";
        scoreEl.textContent = 0;
        document.body.style.backgroundColor = "#b34747";
        checkBtn.disabled = true;
        guessInput.disabled = true;
    }
});

againBtn.addEventListener("click", function () {
    secretNumber = Math.trunc(Math.random() * 10) + 1;
    score = 10;
    scoreEl.textContent = score;
    guessInput.value = "";
    message.textContent = "Start guessing...";
    numberBox.textContent = "?";
    document.body.style.backgroundColor = "#8a2be2";
    checkBtn.disabled = false;
    guessInput.disabled = false;
});
