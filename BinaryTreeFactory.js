const CompleteBinaryTree = require('./CompleteBinaryTree.js');
const BinarySearchTree = require('./BinarySearchTree.js');

function BinaryTreeFactory(type) {
    switch (type) {
        case 'complete':
            return new CompleteBinaryTree();
        case 'binarySearch':
            return new BinarySearchTree();
        default:
            throw new Error('Unknown tree type');
    }
}

module.exports = BinaryTreeFactory;