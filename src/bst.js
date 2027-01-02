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

  insert(value) {
    const newNode = new Node(value);

    if (this.root === null) {
      this.root = newNode;
      return;
    }
    let current = this.root;
    let previous = null;

    while (current !== null) {
      if (value === current.data) return;

      if (value < current.data) {
        previous = current;
        current = current.left;
      } else {
        previous = current;
        current = current.right;
      }
    }

    if (value < previous.data) {
      previous.left = newNode;
    } else {
      previous.right = newNode;
    }
  }

  deleteItem(value) {
    let current = this.root;
    let previous = null;

    while (current !== null && current.data !== value) {
      previous = current;
      if (value < current.data) {
        current = current.left;
      } else {
        current = current.right;
      }
    }
    if (current === null) return;

    let replacement = null;

    // Case 1: Node has no children
    if (current.left === null && current.right === null) {
      if (previous === null) {
        this.root = null;
      } else if (current === previous.left) {
        previous.left = null;
      } else {
        previous.right = null;
      } // Case 2: Node has one child
    } else if (current.left === null || current.right === null) {
      replacement = current.left !== null ? current.left : current.right;

      if (previous === null) {
        this.root = replacement;
      } else if (current === previous.left) {
        previous.left = replacement;
      } else {
        previous.right = replacement;
      }
    } else {
      // Case 3: Node has two children
      let successorParent = current;
      let successor = current.right;

      while (successor.left !== null) {
        successorParent = successor;
        successor = successor.left;
      }

      current.data = successor.data; // copy the successor's value into the node

      if (successorParent === current) {
        successorParent.right = successor.right; // successor was the direct right child
      } else {
        successorParent.left = successor.right; // successor was deeper on the left
      }
    }
  }

  levelOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A callback function is required");
    }

    const visit = (queue) => {
      if (queue.length === 0) return; // base case: nothing left to visit

      const node = queue.shift();
      callback(node.data);

      if (node.left !== null) queue.push(node.left);
      if (node.right !== null) queue.push(node.right);

      visit(queue); // same problem, one node smaller
    };

    if (this.root !== null) visit([this.root]);
  }
}

//succesorPArent = 6
//succesor = 5
