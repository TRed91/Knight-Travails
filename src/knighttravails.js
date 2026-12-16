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

    outputElement.textContent = "Start " + path.join(" ➜ ") + " Target";
})