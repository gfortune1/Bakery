let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function getHumanChoice() {
  let message = "Choose rock, paper, or scissors.";

  while (true) {
    const input = prompt(message);

    if (input === null) {
      return null;
    }

    const choice = input.trim().toLowerCase();

    if (choice === "rock" || choice === "paper" || choice === "scissors") {
      return choice;
    }

    message = "Please enter rock, paper, or scissors.";
  }
}

function playRound(humanChoice, computerChoice) {
  humanChoice = humanChoice.toLowerCase();

  if (humanChoice === computerChoice) {
    return "It's a tie!";
  }

  const humanWins =
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper");

  if (humanWins) {
    humanScore++;
    return `You win! ${humanChoice} beats ${computerChoice}`;
  }

  computerScore++;
  return `You lose! ${computerChoice} beats ${humanChoice}`;
}

function playGame() {
  humanScore = 0;
  computerScore = 0;

  for (let round = 1; round <= 3; round++) {
    const humanChoice = getHumanChoice();

    if (humanChoice === null) {
      return "Game canceled.";
    }

    const computerChoice = getComputerChoice();
    const result = playRound(humanChoice, computerChoice);
    console.log(`Round ${round}: ${result}`);
  }

  console.log(`Final score — You: ${humanScore}, Computer: ${computerScore}`);

  if (humanScore > computerScore) {
    return "You win the game!";
  }

  if (computerScore > humanScore) {
    return "You lose the game!";
  }

  return "The game is a tie!";
}

console.log(playGame());
