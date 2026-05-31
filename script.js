const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let currentPlayer = "X";
let gameActive = true;

let board = ["","","","","","","","",""];

let vsAI = false;

let xScore = 0;
let oScore = 0;
let drawScore = 0;

const winPatterns = [

  [0,1,2],
  [3,4,5],
  [6,7,8],

  [0,3,6],
  [1,4,7],
  [2,5,8],

  [0,4,8],
  [2,4,6]

];

cells.forEach(cell => {
  cell.addEventListener("click", handleCellClick);
});

function handleCellClick(){

  const index = this.dataset.index;

  if(board[index] !== "" || !gameActive){
    return;
  }

  makeMove(index, currentPlayer);

  if(checkWinner(currentPlayer)){
    endGame(currentPlayer);
    return;
  }

  if(board.every(cell => cell !== "")){
    drawGame();
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";

  statusText.innerText = `Player ${currentPlayer} Turn`;

  if(vsAI && currentPlayer === "O"){
    setTimeout(aiMove, 500);
  }

}

function makeMove(index, player){

  board[index] = player;

  cells[index].innerText = player;

  cells[index].classList.add(player.toLowerCase());

}

function aiMove(){

  let emptyCells = board
    .map((val,index) => val === "" ? index : null)
    .filter(val => val !== null);

  let randomIndex =
    emptyCells[Math.floor(Math.random() * emptyCells.length)];

  makeMove(randomIndex, "O");

  if(checkWinner("O")){
    endGame("O");
    return;
  }

  if(board.every(cell => cell !== "")){
    drawGame();
    return;
  }

  currentPlayer = "X";

  statusText.innerText = "Player X Turn";

}

function checkWinner(player){

  return winPatterns.some(pattern => {

    let won = pattern.every(index => board[index] === player);

    if(won){

      pattern.forEach(index => {
        cells[index].classList.add("winning-cell");
      });

    }

    return won;

  });

}

function endGame(player){

  gameActive = false;

  statusText.innerText = `🎉 Player ${player} Wins`;

  if(player === "X"){

    xScore++;
    document.getElementById("xScore").innerText = xScore;

  }else{

    oScore++;
    document.getElementById("oScore").innerText = oScore;

  }

}

function drawGame(){

  gameActive = false;

  statusText.innerText = "🤝 Match Draw";

  drawScore++;

  document.getElementById("drawScore").innerText = drawScore;

}

function restartGame(){

  board = ["","","","","","","","",""];

  gameActive = true;

  currentPlayer = "X";

  statusText.innerText = "Player X Turn";

  cells.forEach(cell => {

    cell.innerText = "";

    cell.classList.remove(
      "x",
      "o",
      "winning-cell"
    );

  });

}

function toggleMode(){

  vsAI = !vsAI;

  document.getElementById("modeText").innerText =
    vsAI ? "Player vs AI" : "Player vs Player";

  restartGame();

}