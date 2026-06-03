import { intStack } from "./stackOp.js";
import { SingleDemMatrix } from "./MatrixOp.js";

// Stack operations
const stack = new intStack([]);
stack.push(12);
stack.push(12);
stack.push(2);
stack.print();

// Single Dem Matric basic operations
const onedMatrix = new SingleDemMatrix([[1,2,3], [1,3,4]]);
console.log(onedMatrix.mul());
console.log(onedMatrix.sum());
console.log(onedMatrix.sub());