// script.js

const board = document.getElementById("board");
const shuffleBtn = document.getElementById("shuffleBtn");
const message = document.getElementById("message");

let tiles = ["1","2","3","4","5","6","7","8",""];

function renderBoard(){
  board.innerHTML = "";

  tiles.forEach((tile,index)=>{
    const div = document.createElement("div");
    div.classList.add("tile");

    if(tile === ""){
      div.classList.add("empty");
    } else {
      div.textContent = tile;
      div.addEventListener("click",()=>moveTile(index));
    }

    board.appendChild(div);
  });

  checkWin();
}

function moveTile(index){
  const emptyIndex = tiles.indexOf("");

  const validMoves = [
    index - 1,
    index + 1,
    index - 3,
    index + 3
  ];

  if(validMoves.includes(emptyIndex)){

    // Prevent wrong side movement
    if(index === 2 && emptyIndex === 3) return;
    if(index === 3 && emptyIndex === 2) return;
    if(index === 5 && emptyIndex === 6) return;
    if(index === 6 && emptyIndex === 5) return;

    [tiles[index], tiles[emptyIndex]] =
    [tiles[emptyIndex], tiles[index]];

    renderBoard();
  }
}

function shuffleBoard(){
  for(let i=tiles.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [tiles[i],tiles[j]] = [tiles[j],tiles[i]];
  }

  message.textContent = "";
  renderBoard();
}

function checkWin(){
  const winPattern = ["1","2","3","4","5","6","7","8",""];

  if(JSON.stringify(tiles) === JSON.stringify(winPattern)){
    message.textContent = "🎉 You Won!";
  }
}

shuffleBtn.addEventListener("click",shuffleBoard);

renderBoard();