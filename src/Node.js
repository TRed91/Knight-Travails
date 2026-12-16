/**
 * Node represents a chess field.
 */
export default class Node {
    constructor(x, y, index){
        this.node = [x, y];
        this.adjacencyList = this.#getAdjList();
        this.index = index;
        this.dist = 0
        this.par = null;
    }

    #getAdjList() {
        const x = this.node[0];
        const y = this.node[1];
        const list = []

        if (x < 7 && y < 6)
            list.push([x + 1, y + 2])
        if (x < 6 && y < 7)
            list.push([x + 2, y + 1])
        if (x < 6 && y > 0)
            list.push([x + 2, y - 1])
        if (x < 7 && y > 1)
            list.push([x + 1, y - 2])
        if (x > 0 && y > 1)
            list.push([x - 1, y - 2])
        if (x > 1 && y > 0)
            list.push([x - 2, y - 1])
        if (x > 1 && y < 7)
            list.push([x - 2, y + 1])
        if (x > 0 && y < 6)
            list.push([x - 1, y + 2])

        return list;
    }
}