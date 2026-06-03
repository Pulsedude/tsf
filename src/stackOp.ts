// stack implementation by using Array

export class intStack {
    private stack: Array<number>;
    constructor(stack: Array<number>) {
        this.stack = stack;
    }
    pop() {
        this.stack.pop();
    }
    push(data: number) {
        this.stack.push(data);
    }
    isempty() {
        if (this.stack.length > 0) {
            return false;
        }
        return true;
    }
    print() {
        console.log(this.stack);
    }
}


// module.exports = intStack;