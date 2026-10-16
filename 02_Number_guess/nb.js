
const minNum = 1;
const maxNum = 100;
const answer = Math.floor(Math.random() * (maxNum - minNum + 1) +minNum);

let attempts = 0;
let running = true;
let startTime = null;
let timeInterval = null;

const guess = document.getElementById('guess');
const submit = document.getElementById('submit');
const attemptsDisplay = document.getElementById('attempts');
const bulbasaur = document.getElementById("bulbasaur");
const timerDisplay = document.getElementById("timer");

submit.addEventListener("click", function() {
    if (!running) return;

    const userGuess = Number(guess.value);

    if (!Number.isInteger(userGuess) || userGuess < minNum || userGuess > maxNum) {
        alert(`Enter a whole number between ${minNum} and ${maxNum}.`);
    } else {

        if (startTime === null) {
            startTime = Date.now();

            timeInterval = setInterval(function() {
                const elapsed = Math.floor((Date.now() - startTime) / 1000);
                const minutes = String(Math.floor(elapsed / 60)).padStart(2, "0");
                const seconds = String(elapsed % 60).padStart(2, "0");

                timerDisplay.textContent = `${minutes}:${seconds}`;
            }, 250);
        }

        attempts++;
        attemptsDisplay.textContent = attempts;

        if (userGuess === answer) {
            clearInterval(timeInterval);

            const elapsed = Math.floor((Date.now() - startTime) / 1000);
            const minutes = String(Math.floor(elapsed / 60)).padStart(2, "0");
            const seconds = String(elapsed % 60).padStart(2, "0");

            timerDisplay.textContent = `${minutes}:${seconds}`;

            bulbasaur.src = "images/happy.png";
            bulbasaur.alt = "Happy Bulbasaur";

            alert(`correct! Attempts: ${attempts}`);
            running = false;

        } else if (userGuess < answer) {
            bulbasaur.src = "images/sad.png";
            bulbasaur.alt = "Sad Bulbasaur";

            alert("too low, try again");

        } else {
            bulbasaur.src = "images/sad.png";
            bulbasaur.alt = "Sad Bulbasaur";

            alert("too high, try again.");
        }
    }
});
