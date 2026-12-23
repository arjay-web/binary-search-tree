import { Node } from "./node.js";

export class Tree {
  constructor(arr) {
    this.root = this.buildTree(arr);
  }

  buildTree(arr) {
    if (arr.lenght === 0) return null;
    const mid = Math.floor((arr.length - 1) / 2);

    const root = new Node(arr[mid]);

    const left = arr.slice(0, mid - 1);
    const right = arr.slice(mid + 1);

    root.left = this.buildTree(left);
    root.right = this.buildTree(right);

    return root;
  }
}
