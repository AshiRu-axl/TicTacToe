const cell = document.querySelectorAll("div");
const xCells = [];
const oCells = [];
const gameFinishSection = document.querySelector(".end-game");
const h2 = document.querySelector("h2");
const restartButton = document.querySelector("button");

let winner;

const winningCombinations = [
  [1, 2, 3],
  [1, 5, 9],
  [3, 5, 7],
  [4, 5, 6],
  [7, 8, 9],
  [1, 4, 7],
  [2, 5, 8],
  [3, 6, 9],
];

const resetGame = () => {
  cell.forEach((div) => (div.innerText = ""));
  xCells.length = 0;
  oCells.length = 0;
  winner = "";
  gameFinishSection.style.visibility = "hidden";
};

const checkWinning = () => {
  for (let i = 0; i < winningCombinations.length; i++) {
    const xWin = winningCombinations[i].every((item) => xCells.includes(item));
    const yWin = winningCombinations[i].every((item) => oCells.includes(item));

    if (xWin || yWin) {
      winner = xWin ? "The X wins!" : "The O wins!";
      h2.innerText = winner;
      gameFinishSection.style.visibility = "visible";

      return;
    }
  }
};

console.log(typeof cell);

let turnOf = "x";

console.log(cell);

cell.forEach((div, key) =>
  div.addEventListener("click", () => {
    if (winner) return;
    div.innerText = turnOf;
    if (turnOf === "x") {
      xCells.push(key + 1);
      console.log(xCells);
      turnOf = "o";
    } else {
      oCells.push(key + 1);
      console.log(oCells);
      turnOf = "x";
    }
    checkWinning();
  })
);

restartButton.addEventListener("click", resetGame);
