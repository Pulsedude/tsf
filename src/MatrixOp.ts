export class SingleDemMatrix {
    private matrix: Array<Array<number>>;
    constructor(matrix: Array<Array<number>>) {
        this.matrix = matrix;
    }

    mul(): number {
        let result: number = 1;
        for (let i of this.matrix) {
            for (let j of i) {
                result *= j;
            }
        }
        return result;
    }

    sum(): number {
        let result: number = 0;
        for (let i of this.matrix) {
            for (let j of i) {
                result += j;
            }
        }
        return result;
    }

    sub(): number {
        let result: number = 0;
        for (let i of this.matrix) {
            for (let j of i) {
                result -= j;
            }
        }
        return result;
    }
}