import Node from "./Node.js";

/**
 * Represents the chessboard for the knight to travail.
 */
export default class Chessboard{

    constructor() {
        this.board = Chessboard.#generateChessBoard();
    }

    static #generateChessBoard = () => {
        const board = []
        let index = 0;
        for (let i = 0; i < 8; i++) {

            for (let j = 0; j < 8; j++) {
                const node = new Node(i, j, index++);
                board.push(node);
            }
        }
        return board;
    }

    #bfs(board, source) {
        const queue = [];
        // set each nodes parent index reference to -1 and distance to infinity
        board.forEach(node => {
            node.par = -1
            node.dist = Infinity
        })
        // set source distance to 0
        source.dist = 0;

        queue.push(source);

        while (queue.length > 0) {
            const currentNode = queue.shift();

            for (const neighbor of currentNode.adjacencyList) {

                const neighborNode = this.#findNode(board, neighbor[0], neighbor[1]);

                if (neighborNode.dist === Infinity) {
                    neighborNode.par = currentNode.index;
                    neighborNode.dist = currentNode.dist + 1;
                    queue.push(neighborNode);
                }
            }
        }
    }

    #findNode(board, x, y, i = 0) {
        if (x === board[i].node[0] && y === board[i].node[1]) {
            return board[i];
        }
        return this.#findNode(board, x, y, i + 1);
    }

    #findNodeByIndex(board, index) {
        for (const node of board) {
            if (node.index === index) {
                return node;
            }
        }
    }

    #findPath(board, source, target) {

        this.#bfs(board, source, target);

        const path = [];
        let currentNode = target;
        path.push(target);

        while(currentNode.par !== -1) {
            let parNode = this.#findNodeByIndex(board, currentNode.par);
            path.push(parNode);
            currentNode = parNode;
        }

        let processPath = [];
        path.forEach(node => {
            processPath.push(node.node);
        });
        return processPath.reverse();
    }

    /**
     * Takes start field and target field coordinates and returns the shortest path for a knight to traverse
     * @param start the starting field. Must be an array of length 2 and within range [0, 0] and [7, 7]
     * @param target the target field. Must be an array tof length 2 and within range [0, 0] and [7, 7]
     * @returns {*[]} An array of arrays of length 2 representing the shortest path from start to target
     */
    knightMoves(start, target) {
        const startNode = this.#findNode(this.board, start[0], start[1]);
        const targetNode = this.#findNode(this.board, target[0], target[1]);
        startNode.dist = 0;
        return this.#findPath(this.board, startNode, targetNode)
    }
}