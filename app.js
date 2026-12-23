function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    const randomNumber = Math.floor(Math.random() * choices.length);

    return choices[randomNumber];
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        return {
            winner: "tie",
            message: "Round Result: It's a tie!",
        };
    }

    const humanWins =
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper");

    return {
        winner: humanWins ? "human" : "computer",
        message: humanWins
            ? `Round Result: ${capitalize(humanChoice)} beats ${capitalize(computerChoice)}.`
            : `Round Result: ${capitalize(computerChoice)} beats ${capitalize(humanChoice)}.`,
    };
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    let gameOver = false;

    const roundResult = document.querySelector("#roundResult");
    const humanScoreElement = document.querySelector("#humanScore");
    const computerScoreElement = document.querySelector("#computerScore");
    const gameResult = document.querySelector("#gameResult");

    const userSelection = document.querySelector("#userSelection");
    const buttons = userSelection.querySelectorAll(".choice");
    const restartButton = document.querySelector("#restart");

    restartButton.addEventListener("click", () => {
        gameOver = false;
        roundResult.textContent = "";
        gameResult.textContent = "";
        humanScore = 0;
        computerScore = 0;
        humanScoreElement.textContent = 0;
        computerScoreElement.textContent = 0;
        buttons.forEach((button) => (button.disabled = false));
    });

    userSelection.addEventListener("click", (e) => {
        if (gameOver) return;

        let result = {};
        const target = e.target;
        switch (target.id) {
            case "rock":
                result = playRound("rock", getComputerChoice());
                break;
            case "paper":
                result = playRound("paper", getComputerChoice());
                break;
            case "scissors":
                result = playRound("scissors", getComputerChoice());
                break;
        }

        roundResult.textContent = result.message;
        switch (result.winner) {
            case "human":
                humanScore++;
                break;
            case "computer":
                computerScore++;
                break;
        }

        humanScoreElement.textContent = humanScore;
        computerScoreElement.textContent = computerScore;

        if (humanScore >= 5 || computerScore >= 5) {
            gameOver = true;
            buttons.forEach((button) => (button.disabled = true));

            if (humanScore > computerScore) {
                gameResult.textContent = "Congrats! You WON the game.";
            } else {
                gameResult.textContent =
                    "Computer won the game. Give it another try!";
            }
        }
    });
}

playGame();
