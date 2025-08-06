const Node = require('./Node');

class BinarySearchTree {
    constructor() {
        this.root = null;
    }

    insert(data) {
        const newNode = new Node(data);
        if (!this.root) {
            this.root = newNode;
            return;
        }
        let current = this.root;
        while (true) {
            if (data < current.data) {
                if (!current.left) {
                    current.left = newNode;
                    return;
                }
                current = current.left;
            } else {
                if (!current.right) {
                    current.right = newNode;
                    return;
                }
                current = current.right;
            }
        }
    }

    clear() {
        this.root = null;
    }

    inorderTraversal(node, result = []) {
        const stackArray = [];
        let current = node;
        while (current || stackArray.length) {
            while (current) {
                stackArray.push(current);
                current = current.left;
            }
            current = stackArray.pop();
            result.push(current.data);
            current = current.right;
        }
        return result;
    }

    postorderTraversalTwoStacks(node = this.root) {
        if (!node) return [];
        const result = [];
        const stack1 = [node];
        const stack2 = [];

        while (stack1.length) {
            const current = stack1.pop();
            stack2.push(current);

            if (current.left) stack1.push(current.left);
            if (current.right) stack1.push(current.right);
        }

        while (stack2.length) {
            result.push(stack2.pop().data);
        }

        return result;
    }

    postorderTraversalOneStack(node = this.root) {
        if (!node) return [];
        const result = [];
        const stack = [];
        let current = node;
        let lastVisited = null;

        while (current || stack.length) {
            if (current) {
                stack.push(current);
                current = current.left;
            } else {
                const peekNode = stack[stack.length - 1];
                if (peekNode.right && lastVisited !== peekNode.right) {
                    current = peekNode.right;
                } else {
                    result.push(peekNode.data);
                    lastVisited = stack.pop();
                }
            }
        }

        return result;
    }

    getInorderTraversal() {
        return this.inorderTraversal(this.root);
    }

    getPostOrderTraversal() {
        return {
            One: this.postorderTraversalOneStack(),
            Two: this.postorderTraversalTwoStacks()
        };
    }
}

module.exports = BinarySearchTree;