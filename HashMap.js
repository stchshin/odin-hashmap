import { LinkedList } from './linkedlist.js'

export class HashMap {
    constructor() {
        this._loadFactor = 0.75;
        this._capacity = 16;
        this.data = new Array(this._capacity);
    }

    hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this._capacity;
        }

        return hashCode;
    }

    resize() {
        if (this.length() / this._capacity > this._loadFactor) {
            let tempData = this.data;
            this.clear();
            this._capacity *= 2;
            for (let i = 0; i < tempData.length; i++) {
                if (tempData[i] != null) {
                    for (let node = tempData[i].head(); node != null; node = node.nextNode) {
                        this.set(node.value[0], node.value[1]);
                    }
                }
            }
        }
    }

    set(key, value) {
        let address = this.hash(key);
        if (address < 0 || address >= this._capacity) {
            throw new Error("Trying to access index out of bounds");
        };
        if (this.data[address] == null) {
            let linkedlist = new LinkedList;
            linkedlist.append([key, value]);
            this.data[address] = linkedlist;
        } else {
            if (!this.has(key)) {
                this.data[address].append([key, value]);
            } else {
                for (let node = this.data[address].head(); node != null; node = node.nextNode) {
                    if (node.value[0] == key) {
                        node.value[1] = value;
                    }
                }
            }
        }
        this.resize();
    }

    get(key) {
        let address = this.hash(key);
        if (address < 0 || address >= this.length) {
            throw new Error("Trying to access index out of bounds");
        };
        if (this.data[address] != null) {
            for (let node = this.data[address].head(); node != null; node = node.nextNode) {
                if (node.value[0] == key) {
                    return node.value[1];
                }
            }
        }
        return null;
    }

    has(key) {
        let address = this.hash(key);
        if (address < 0 || address >= this._capacity) {
            throw new Error("Trying to access index out of bounds");
        };
        if (this.data[address] != null) {
            for (let node = this.data[address].head(); node != null; node = node.nextNode) {
                if (node.value[0] == key) {
                    return true;
                }
            }
        }
        return false;
    }

    remove(key) {
        let address = this.hash(key);
        if (address < 0 || address >= this._capacity) {
            throw new Error("Trying to access index out of bounds");
        };
        if (this.data[address] != null) {
            for (let node = this.data[address].head(); node != null; node = node.nextNode) {
                if (node.value[0] == key) {
                    let index = this.data[address].findIndex(node.value);
                    this.data[address].removeAt(index);
                    return true;
                }
            }
        }
        return false;
    }

    length() {
        let length = 0;
        for (let i = 0; i < this.data.length; i++) {
            if (this.data[i] != null) {
                for (let node = this.data[i].head(); node != null; node = node.nextNode) {
                    length++;
                }
            }
        }
        return length;
    }

    clear() {
        this.data = new Array(this._capacity);
    }

    keys() {
        let result = [];
        for (let i = 0; i < this.data.length; i++) {
            if (this.data[i] != null) {
                for (let node = this.data[i].head(); node != null; node = node.nextNode) {
                    result.push(node.value[0]);
                }
            }
        }
        return result;
    }

    values() {
        let result = [];
        for (let i = 0; i < this.data.length; i++) {
            if (this.data[i] != null) {
                for (let node = this.data[i].head(); node != null; node = node.nextNode) {
                    result.push(node.value[1]);
                }
            }
        }
        return result;

    }

    entries() {
        let result = [];
        for (let i = 0; i < this.data.length; i++) {
            if (this.data[i] != null) {
                for (let node = this.data[i].head(); node != null; node = node.nextNode) {
                    result.push([node.value[0], node.value[1]]);
                }
            }
        }
        return result;
    }
}