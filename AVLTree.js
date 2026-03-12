const TreeNode = require('./Node');

class AVLTree {

  constructor() {
    this.root = null;
  }

  getHeight(node) {
    if (!node) return 0;
    return node.height;
  }

  getBalance(node) {
    if (!node) return 0;
    return this.getHeight(node.left) - this.getHeight(node.right);
  }

  rotateRight(y) {
    const x = y.left;
    const T2 = x.right;

    x.right = y;
    y.left = T2;

    y.height = Math.max(this.getHeight(y.left), this.getHeight(y.right)) + 1;
    x.height = Math.max(this.getHeight(x.left), this.getHeight(x.right)) + 1;

    return x;
  }

  rotateLeft(x) {
    const y = x.right;
    const T2 = y.left;

    y.left = x;
    x.right = T2;

    x.height = Math.max(this.getHeight(x.left), this.getHeight(x.right)) + 1;
    y.height = Math.max(this.getHeight(y.left), this.getHeight(y.right)) + 1;

    return y;
  }

  insert(value) {

    let inserted = false;

    const insertNode = (node, value) => {

      if (!node) {
        inserted = true;
        return new TreeNode(value);
      }

      if (value === node.value) {
        return node;
      }

      if (value < node.value) {
        node.left = insertNode(node.left, value);
      } else {
        node.right = insertNode(node.right, value);
      }

      node.height = 1 + Math.max(
        this.getHeight(node.left),
        this.getHeight(node.right)
      );

      const balance = this.getBalance(node);

      // LEFT LEFT
      if (balance > 1 && value < node.left.value) {
        return this.rotateRight(node);
      }

      // RIGHT RIGHT
      if (balance < -1 && value > node.right.value) {
        return this.rotateLeft(node);
      }

      // LEFT RIGHT
      if (balance > 1 && value > node.left.value) {
        node.left = this.rotateLeft(node.left);
        return this.rotateRight(node);
      }

      // RIGHT LEFT
      if (balance < -1 && value < node.right.value) {
        node.right = this.rotateRight(node.right);
        return this.rotateLeft(node);
      }

      return node;
    };

    this.root = insertNode(this.root, value);

    return inserted;
  }

}

module.exports = AVLTree;
