const choices = document.querySelectorAll(".choice");

const resultMessage = document.getElementById("result-message");

const playerMove = document.getElementById("player-move");
const computerMove = document.getElementById("computer-move");

const playerScoreDisplay = document.getElementById("player-score");
const computerScoreDisplay = document.getElementById("computer-score");

const resetButton = document.getElementById("reset-button");

const moves = ["rock", "paper", "scissors"];

let playerScore = 0;
let computerScore = 0;

function computerChoice() {
    const randomIndex = Math.floor(Math.random() * moves.length);

    return moves[randomIndex];
}

function findWinner(player, computer) {

    if (player === computer) {
        return "draw";
    }

    if (
        (player === "rock" && computer === "scissors") ||
        (player === "paper" && computer === "rock") ||
        (player === "scissors" && computer === "paper")
    ) {
        return "player";
    }

    return "computer";
}

function playRound(playerChoice) {

    const computer = computerChoice();
    const winner = findWinner(playerChoice, computer);

    playerMove.textContent = getMoveSymbol(playerChoice);
    computerMove.textContent = getMoveSymbol(computer);

    choices.forEach(function (button) {
        button.classList.remove("selected");
    });

    const selectedButton = document.querySelector(
        `[data-choice="${playerChoice}"]`
    );

    selectedButton.classList.add("selected");

    if (winner === "player") {

        playerScore++;

        resultMessage.textContent =
            "You won";

    } else if (winner === "computer") {

        computerScore++;

        resultMessage.textContent =
            "Yaha bhi jeeti hui baazi haar gye";

    } else {

        resultMessage.textContent =
            "It's a draw";

    }

    playerScoreDisplay.textContent = playerScore;
    computerScoreDisplay.textContent = computerScore;
}

function getMoveSymbol(move) {

    const symbols = {
        rock: "🪨",
        paper: "📜",
        scissors: "✂️"
    };

    return symbols[move];
}

choices.forEach(function (button) {

    button.addEventListener("click", function () {
        const playerChoice = button.dataset.choice;

        playRound(playerChoice);

    });

});

function resetGame() {

    playerScore = 0;
    computerScore = 0;

    playerScoreDisplay.textContent = "0";
    computerScoreDisplay.textContent = "0";
    playerMove.textContent = "?";
    computerMove.textContent = "?";

    resultMessage.textContent = "Make your move";

    choices.forEach(function (button) {
        button.classList.remove("selected");
    });
}

resetButton.addEventListener("click", resetGame);


