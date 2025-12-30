const gameContainer = document.getElementById("game");
const statusText = document.getElementById("status");
let currentplayer = "x";
let gameActive = true;
let board = ["", "", "", "", "", "", "", "", ""];

const winConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6], // diagonals
];

function createboard() {
    gameContainer.innerHTML = "";
    board.forEach((cell, index) => {
        const celldiv = document.createElement("div");
        celldiv.classList.add("cell");
        celldiv.dataset.index = index;
        celldiv.innerText = cell;
        celldiv.addEventListener("click", handleclick);
        gameContainer.appendChild(celldiv)
    })
}

function handleclick(e) {
    const index = e.target.dataset.index;
    if (board[index] !== "" || !gameActive) return;

    board[index] = currentplayer;
    e.target.innerText = currentplayer;
    checkwinner();
}

function checkwinner() {
    let roundwon = false;
    for (let Condition of winConditions) {
        const [a, b, c] = Condition;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            roundwon = true;
            break;
        }
    }

    if (roundwon) {
        statusText.innerText = `player ${currentplayer} wins`;
        gameActive = false;
        return;
    }

    if (!board.includes("")) {
        statusText.innerText = "It's a draw!";
        gameActive = false;
        return;
    }

    currentplayer = currentplayer === "x" ? "o" : "x";
    statusText.innerText = `player ${currentplayer}'s turn`;
}

function restartgame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentplayer = "x";
    gameActive = true;
    statusText.innerText = `player ${currentplayer}'s turn`;
    createboard();
}

createboard();
