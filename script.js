
let currentPlayer = "X";
let cells = document.querySelectorAll(".cell");
let statusText = document.getElementById("status");
let gameActive = true;

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

cells.forEach((cell) => {
  cell.addEventListener("click", () => {
    if (cell.textContent !== "" || !gameActive) return;

    cell.textContent = currentPlayer;

    if (checkWinner()) {
      statusText.textContent = "Player " + currentPlayer + " wins!";
      gameActive = false;
      return;
    }

    if ([...cells].every(cell => cell.textContent !== "")) {
      statusText.textContent = "It's a draw!";
      gameActive = false;
      return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = "Player " + currentPlayer + "'s turn";
  });
});

function checkWinner() {
  const winningCombination = winningCombinations.find(combination => {
    return combination.every(index =>
      cells[index].textContent === currentPlayer
    );
  });

  if (winningCombination) {
    winningCombination.forEach(index => {
      cells[index].classList.add("winner");
    });
    return true;
  }

  return false;
}

function restartGame() {
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("winner");
  });

  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = "Player X's turn";
}
