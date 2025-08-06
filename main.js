const BinaryTreeFactory = require('./BinaryTreeFactory.js');

// This file serves as the main entry point for the binary tree implementation
// It allows the creation of different types of binary trees using the factory pattern
const trees = BinaryTreeFactory('complete'); // or 'binarySearch' for a binary search tree

trees.insert(10);
trees.insert(5);
// trees.insert(15);
// console.log('Inorder Traversal:', trees.getInorderTraversal());
// trees.clear();
// console.log('Inorder Traversal after clearing:', trees.getInorderTraversal());

const tree1 = BinaryTreeFactory('binarySearch');
tree1.insert(20);
tree1.insert(10);
tree1.insert(30);
// console.log('Binary Search Tree Inorder Traversal:', tree1.getInorderTraversal());
// console.log(tree1.clear());
// console.log('Binary Search Tree Inorder Traversal after clearing:', tree1.getInorderTraversal());
// tree1.insert(20);
// tree1.insert(10);
// tree1.insert(30);
// Get and print postorder traversals
const postorders = tree1.getPostOrderTraversal();
console.log('Postorder Traversal using Two Stacks:', postorders.Two);
console.log('Postorder Traversal using One Stack:', postorders.One);

// Clear and check traversal after reset
tree1.clear();
const clearedPostorders = tree1.getPostOrderTraversal();
console.log('After Clearing — Two Stack:', clearedPostorders.Two);
console.log('After Clearing — One Stack:', clearedPostorders.One);

