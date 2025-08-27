let cells = document.querySelectorAll(".cell");
let currentPlayer = "x";
let pcPlayer = "o";
let randomPick = null;
let playerScore = 0;
let computerScore = 0;
let resetButton = document.querySelector(".btn-reset");
let clearButton = document.querySelector(".btn-clear");
let pvp = document.querySelector(".btn-mode");
let mode = "pc";
let pcRandomPick = () => {
  let randomnumber = Math.floor(Math.random() * 9);
  if (cells[randomnumber].innerHTML === "") {
    cells[randomnumber].innerHTML = pcPlayer;
  } else {
    pcRandomPick();
  }
};
cells.forEach((cellbox) => {
  cellbox.addEventListener("click", () => {
    if (cellbox.innerHTML === "") {
      if (mode === "pc") {
        cellbox.innerHTML = currentPlayer;
        whoIsTheWinner();
        pcRandomPick();
        whoIsTheWinner();
      } else if (mode === "pvp") {
        cellbox.innerHTML = currentPlayer;
        whoIsTheWinner();
        if (currentPlayer === "x") {
          currentPlayer = "o";
        } else {
          currentPlayer = "x";
        }
      }
    }
  });
});

function clearBoard() {
  cells.forEach((cellbox) => {
    cellbox.innerHTML = "";
  });
  document.querySelector(".whowin").textContent = "Lets Begin!";
}
function whoIsTheWinner() {
  if (
    (cells[0].innerHTML === currentPlayer &&
      cells[3].innerHTML === currentPlayer &&
      cells[6].innerHTML === currentPlayer) ||
    (cells[0].innerHTML === currentPlayer &&
      cells[1].innerHTML === currentPlayer &&
      cells[2].innerHTML === currentPlayer) ||
    (cells[0].innerHTML === currentPlayer &&
      cells[4].innerHTML === currentPlayer &&
      cells[8].innerHTML === currentPlayer) ||
    (cells[3].innerHTML === currentPlayer &&
      cells[4].innerHTML === currentPlayer &&
      cells[5].innerHTML === currentPlayer) ||
    (cells[6].innerHTML === currentPlayer &&
      cells[7].innerHTML === currentPlayer &&
      cells[8].innerHTML === currentPlayer) ||
    (cells[1].innerHTML === currentPlayer &&
      cells[4].innerHTML === currentPlayer &&
      cells[7].innerHTML === currentPlayer) ||
    (cells[2].innerHTML === currentPlayer &&
      cells[5].innerHTML === currentPlayer &&
      cells[8].innerHTML === currentPlayer) ||
    (cells[2].innerHTML === currentPlayer &&
      cells[4].innerHTML === currentPlayer &&
      cells[6].innerHTML === currentPlayer)
  ) {
    document.querySelector(".whowin").textContent = "You have Win!";
    playerScore++;
    document.querySelector(".score-x").textContent = playerScore;
    setTimeout(clearBoard, 1000);
    if (playerScore === 10) {
      alert("🎉 You reached 10 and Won the Game!");
      playerScore = 0;
      computerScore = 0;
      document.querySelector(".score-x").textContent = playerScore;
      document.querySelector(".score-o").textContent = computerScore;
    }
  } else if (
    (cells[0].innerHTML === pcPlayer &&
      cells[3].innerHTML === pcPlayer &&
      cells[6].innerHTML === pcPlayer) ||
    (cells[0].innerHTML === pcPlayer &&
      cells[1].innerHTML === pcPlayer &&
      cells[2].innerHTML === pcPlayer) ||
    (cells[0].innerHTML === pcPlayer &&
      cells[4].innerHTML === pcPlayer &&
      cells[8].innerHTML === pcPlayer) ||
    (cells[3].innerHTML === pcPlayer &&
      cells[4].innerHTML === pcPlayer &&
      cells[5].innerHTML === pcPlayer) ||
    (cells[6].innerHTML === pcPlayer &&
      cells[7].innerHTML === pcPlayer &&
      cells[8].innerHTML === pcPlayer) ||
    (cells[1].innerHTML === pcPlayer &&
      cells[4].innerHTML === pcPlayer &&
      cells[7].innerHTML === pcPlayer) ||
    (cells[2].innerHTML === pcPlayer &&
      cells[5].innerHTML === pcPlayer &&
      cells[8].innerHTML === pcPlayer) ||
    (cells[2].innerHTML === pcPlayer &&
      cells[4].innerHTML === pcPlayer &&
      cells[6].innerHTML === pcPlayer)
  ) {
    document.querySelector(".whowin").textContent = "Computer has Won";
    computerScore++;
    document.querySelector(".score-o").textContent = computerScore;
    setTimeout(clearBoard, 1000);
    if (computerScore === 10) {
      alert("💻 Computer reached 10 and Won the Game!");
      playerScore = 0;
      computerScore = 0;
      document.querySelector(".score-x").textContent = playerScore;
      document.querySelector(".score-o").textContent = computerScore;
    }
  }
}
function resetButtonfunction(buttonToFunction) {
  buttonToFunction.addEventListener("click", () => {
    clearBoard();
    playerScore = 0;
    computerScore = 0;
    document.querySelector(".score-x").textContent = playerScore;
    document.querySelector(".score-o").textContent = computerScore;
  });
}
resetButtonfunction(resetButton);
clearButton.addEventListener("click", () => {
  clearBoard();
});

function switchMode() {
  pvp.addEventListener("click", () => {
    if (mode === "pc") {
      mode = "pvp";
      pvp.textContent = "Mode: PVP";
    } else {
      mode = "pc";
      pvp.textContent = "Mode: PC";
    }
  });
}
switchMode();
