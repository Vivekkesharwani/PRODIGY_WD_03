const board = document.getElementById("board");
const cells = document.querySelectorAll(".cell");
const restartBtn = document.getElementById("restartBtn");
const popup = document.getElementById("popup");
const resultMsg = document.getElementById("resultMsg");

let currentPlayer = "x";
let gameActive = true;
let gameState = ["", "", "", "", "", "", "", "", ""];

const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

function handleClick(e) {
  const index = e.target.dataset.index;

  if (gameState[index] !== "" || !gameActive) return;

  gameState[index] = currentPlayer;
  e.target.textContent = currentPlayer.toUpperCase();
  e.target.classList.add(currentPlayer);

  if (checkWin(currentPlayer)) {
    showPopup(`${currentPlayer.toUpperCase()} Wins! 🎉`);
    gameActive = false;
    return;
  }

  if (!gameState.includes("")) {
    showPopup("It's a Draw! 🤝");
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "x" ? "o" : "x";
}

function checkWin(player) {
  return winningCombos.some(combo => {
    return combo.every(index => gameState[index] === player);
  });
}

function restartGame() {
  gameState = ["", "", "", "", "", "", "", "", ""];
  gameActive = true;
  currentPlayer = "x";
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("x", "o");
  });
  closePopup();
}

function showPopup(message) {
  resultMsg.textContent = message;
  popup.style.display = "flex";
}

function closePopup() {
  popup.style.display = "none";
}

cells.forEach(cell => cell.addEventListener("click", handleClick));
restartBtn.addEventListener("click", restartGame);
