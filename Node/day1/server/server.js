import greet from './greet.js';
import math from './math.js';
import checkEvenOdd from './number.js';
import { multiple, subtract } from './calculator.js';
const server = () => {
    console.log("Server file is running");
    console.log(greet("sri"));
    console.log(math(10,5));
    console.log(checkEvenOdd(7));
    console.log(multiple(2,5));
    console.log(subtract(5,3));
    
    
}
server();

export default server