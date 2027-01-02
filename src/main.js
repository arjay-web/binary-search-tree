import { Tree } from "./bst.js";
let arr = [3, 5, 8, 10, 15, 20];
const test = new Tree(arr);

test.insert(6);
test.insert(7);
console.log(test.levelOrderForEach(console.log));
