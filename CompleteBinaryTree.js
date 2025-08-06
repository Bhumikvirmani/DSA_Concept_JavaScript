const Node = require('./Node');

// This class implements a binary tree with an inorder traversal method
// It allows inserting nodes in a level order manner and retrieving the inorder traversal of the tree
class CompleteBinaryTree {
    constructor() {
        this.root = null;
    }
    insert(data){
        const newNode = new Node(data);
        if(!this.root){
            this.root = newNode;
            return;
        }
        const queue = [this.root];
        while(queue.length){
            const current = queue.shift();
            if(!current.left){
                current.left = newNode;
                return;
            }
            if(!current.right){
                current.right = newNode;
                return;
            }
            queue.push(current.left);
            queue.push(current.right);
        }
    }
  
    inorderTraversals(node, result = []) {
        if (node) {
            this.inorderTraversals(node.left, result);
            result.push(node.data);
            this.inorderTraversals(node.right, result);
        }
        return result;
    }
    getInorderTraversal() {
        return this.inorderTraversals(this.root);
    }
    clear() {
        this.root = null;
    }   
}

module.exports = CompleteBinaryTree;