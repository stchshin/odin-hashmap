import { Node } from './node.js'

export class LinkedList {
    constructor() {
        this._head = null;
    }

    append(value) {
        let currentNode = this._head;
        let newNode = new Node();
        newNode.value = value;
        if (this._head) {
            for (let i = 0; i < this.size() - 1; i++) {
                currentNode = currentNode.nextNode;
            }
            currentNode.nextNode = newNode;
        } else {
            this._head = newNode;
        }
    }

    prepend(value) {
        let newNode = new Node();
        newNode.value = value;
        if (this.size != 0) {
            newNode.nextNode = this._head;
        }
        this._head = newNode;
    }

    size() {
        if (this._head) {
            let currentNode = this._head;
            let count = 0;
            while (currentNode != null) {
                count++;
                currentNode = currentNode.nextNode;
            }
            return count;
        } else {
            return 0;
        }
    }

    head() {
        if (this._head == null) {
            return undefined;
        } else {
            return this._head;
        }
    }

    tail() {
        if (this._head == null) {
            return undefined;
        } else {
            let currentNode = this._head;
            let value;
            while (currentNode != null) {
                value = currentNode.value;
                currentNode = currentNode.nextNode;
            }
            return value;
        }
    }

    at(index) {
        let currentNode = this._head;
        for (let i = 0; i <= index; i++) {
            if (currentNode != null) {
                if (i == index) {
                    return currentNode.value;
                } else {
                    currentNode = currentNode.nextNode;
                }
            } else {
                return undefined;
            }
        }
    }

    pop() {
        if (this._head != null) {
            let value = this._head.value;
            this._head = this._head.nextNode;
            return value;
        } else {
            return undefined;
        }
    }

    contains(value) {
        let currentNode = this._head;
        while (currentNode != null) {
            if (currentNode.value == value) {
                return true;
            } else {
                currentNode = currentNode.nextNode;
            }
        }
        return false;
    }

    findIndex(value) {
        let currentNode = this._head;
        let index = 0;
        while (currentNode != null) {
            if (currentNode.value == value) {
                return index;
            } else {
                currentNode = currentNode.nextNode;
                index++;
            }
        }
        return -1;
    }

    toString() {
        if (this.size != 0) {
            let currentNode = this._head;
            let string = '';
            while (currentNode != null) {
                string += `( ${currentNode.value} ) -> `;
                currentNode = currentNode.nextNode;
            }
            string += 'null';
            return string;
        } else {
            return '';
        }
    }

    insertAt(index, ...values) {
        if (index < 0 || index >= this.size()) {
            throw new RangeError;
        }

        let tempNode;
        let currentNode;
        if (index == 0) {
            tempNode = this._head;
        } else {
            currentNode = this._head;
            let count = 0;
            while (count < index - 1) {
                currentNode = currentNode.nextNode;
                count++;
            }
            tempNode = currentNode.nextNode;
        }
        for (let i = 0; i < values.length; i++) {
            let newNode = new Node;
            newNode.value = values[i];

            if (index == 0 && i == 0) {
                this._head = newNode;
                currentNode = this._head;
            }
            currentNode.nextNode = newNode;
            currentNode = newNode;
            if (i == values.length - 1) {
                newNode.nextNode = tempNode;
            }
        }
    }

    removeAt(index) {
        if (index < 0 || index >= this.size()) {
            throw new RangeError;
        }
        if (index == 0) {
            this._head = this._head.nextNode;
        } else {
            let currentNode = this._head;
            let count = 0;
            while (count < index - 1) {
                currentNode = currentNode.nextNode;
                count++;
            }
            currentNode.nextNode =currentNode.nextNode.nextNode;
        }
    }
}