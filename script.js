let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;
let mode = null;
let matchCount = 0;

let scoreX = 0, scoreO = 0, scoreDraw = 0;

const boardElement = document.getElementById("board");

// Initialize Board
function createBoard() {
  boardElement.innerHTML = "";
  board.forEach((_, index) => {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.addEventListener("click", () => handleCellClick(index));
    boardElement.appendChild(cell);
  });
}

// Mode Selection
function setMode(selectedMode) {
  mode = selectedMode;
  document.getElementById("modeSelect").style.display = "none";
  document.getElementById("gameSection").style.display = "block";
  restartGame();
}

// Handle Cell Click
function handleCellClick(index) {
  if (!gameActive) {
    restartGame();
    return;
  }
  if (board[index] !== "") return;

  board[index] = currentPlayer;
  updateBoard();

  let winPattern = checkWin();
  if (winPattern) {
    gameActive = false;
    highlightWinningCells(winPattern);
    updateScore(currentPlayer);
    showAdIfNeeded();
    return;
  } else if (board.every(cell => cell !== "")) {
    gameActive = false;
    scoreDraw++;
    document.getElementById("scoreDraw").textContent = `Draws: ${scoreDraw}`;
    showAdIfNeeded();
    return;
  }

  // Switch Player
  currentPlayer = currentPlayer === "X" ? "O" : "X";

  // AI Turn if Single Player (with 0.5s delay)
  if (mode === "single" && currentPlayer === "O" && gameActive) {
    setTimeout(aiMove, 500); // 👈 Delay here
  }
}

// AI Simple Logic (random empty cell)
function aiMove() {
  const emptyCells = board.map((v, i) => v === "" ? i : null).filter(v => v !== null);
  const move = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  handleCellClick(move);
}

// Update Board UI
function updateBoard() {
  Array.from(boardElement.children).forEach((cell, i) => {
    cell.textContent = board[i];
    if (board[i] !== "") cell.classList.add("taken");
    else cell.classList.remove("taken", "winning");
  });
}

// Check Winner (returns winning pattern or null)
function checkWin() {
  const wins = [
    [0,1,2],[3,4,5],[6,7,8], // rows
    [0,3,6],[1,4,7],[2,5,8], // cols
    [0,4,8],[2,4,6]           // diagonals
  ];
  for (let pattern of wins) {
    if (pattern.every(i => board[i] === currentPlayer)) {
      return pattern;
    }
  }
  return null;
}

// Highlight Winning Cells
function highlightWinningCells(pattern) {
  pattern.forEach(i => {
    boardElement.children[i].classList.add("winning");
  });
}

// Update Scores
function updateScore(winner) {
  if (winner === "X") {
    scoreX++;
    document.getElementById("scoreX").textContent = `Player X: ${scoreX}`;
  } else {
    scoreO++;
    document.getElementById("scoreO").textContent = `Player O: ${scoreO}`;
  }
}

// Restart Game
function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  createBoard();
}

// Reset Scores
function resetScores() {
  scoreX = scoreO = scoreDraw = 0;
  document.getElementById("scoreX").textContent = "Player X: 0";
  document.getElementById("scoreO").textContent = "Player O: 0";
  document.getElementById("scoreDraw").textContent = "Draws: 0";
  restartGame();
}

// Ads Simulation (every 5 matches)
function showAdIfNeeded() {
  matchCount++;
  if (matchCount % 5 === 0) {
    document.getElementById("adModal").style.display = "flex";
  }
}

function closeAd() {
  document.getElementById("adModal").style.display = "none";
  restartGame();
}
