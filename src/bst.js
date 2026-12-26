import { Node } from "./node.js";

export class Tree {
  constructor(arr) {
    this.root = this.buildTree(arr);
  }

  buildTree(arr) {
    const sorted = [...new Set([...arr].sort((a, b) => a - b))];
    return this.buildBalancedTree(sorted);
  }

  buildBalancedTree(arr) {
    if (arr.length === 0) return null;
    const mid = Math.floor((arr.length - 1) / 2);

    const root = new Node(arr[mid]);

    const left = arr.slice(0, mid);
    const right = arr.slice(mid + 1);

    root.left = this.buildBalancedTree(left);
    root.right = this.buildBalancedTree(right);

    return root;
  }

  includes(value) {
    let current = this.root;
    while (current !== null) {
      if (current.data === value) {
        return true;
      } else if (current.data > value) {
        current = current.left;
      } else {
        current = current.right;
      }
    }
    return false;
  }
}
