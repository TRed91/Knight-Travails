import Chessboard from "./ChessBoard.js";

const chessBoard = new Chessboard();

const move = chessBoard.knightMoves([0,0], [7,7])
console.log(move)