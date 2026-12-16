import Chessboard from "./ChessBoard.js";

const formElement = document.querySelector("form");
const outputElement = document.querySelector("#output");

formElement.addEventListener('submit', (e) => {
    e.preventDefault();
    const startX = parseInt(e.target[0].value);
    const startY = parseInt(e.target[1].value);
    const targetX = parseInt(e.target[2].value);
    const targetY = parseInt(e.target[3].value);

    const chessBoard = new Chessboard();
    const path = chessBoard.knightMoves([startX, startY], [targetX, targetY]);

    outputElement.innerHTML = '';
    drawBoard();
    resetCells();
    paintCells(path)
    //outputElement.textContent = "Start " + path.join(" ➜ ") + " Target";
})

const resetCells = () => {
    for (const row of outputElement.children) {
        for (const cell of row.children) {
            cell.style.backgroundColor = "white";
        }
    }
}

const paintCells = (path) => {
    for (let i = 0; i < path.length; i++) {
        for (const row of outputElement.children) {
            for (const cell of row.children) {
                if (cell.dataset.coord === `${path[i][0]}${path[i][1]}`){
                    if (i === 0){
                        cell.style.backgroundColor = "#2fa912";
                    }
                    else if (i === path.length - 1){
                        cell.style.backgroundColor = "#c91616";
                    } else {
                        cell.style.backgroundColor = "#0e4183";
                    }
                    cell.innerHTML = `${i + 1}`
                }
            }
        }
    }
}

const drawBoard = () => {
    for (let i = 0; i < 8; i++){
        const rowDiv = document.createElement("div");
        rowDiv.classList.add("row");
        for (let j = 0; j < 8; j++){
            const cell = document.createElement("div");
            cell.classList.add("cell");
            cell.dataset.coord = `${i}${j}`;
            rowDiv.appendChild(cell);
        }
        outputElement.appendChild(rowDiv);
    }
}