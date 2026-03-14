export class Node {
    constructor() {
        this._value = null;
        this._nextNode = null;
    }

    get value() {
        return this._value;
    }

    set value(value)  {
        this._value = value;
    }

    get nextNode() {
        return this._nextNode;
    }

    set nextNode(nextNode) {
        this._nextNode = nextNode;
    }
}