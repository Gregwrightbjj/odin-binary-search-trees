// Node's built-in assert tool stops the script when a check gets a wrong answer.
import assert from "node:assert/strict";

// ./ means tree.mjs is in the same folder as main.mjs.
import { Tree } from "./tree.mjs";

function collect(tree, method) {
    const values = [];

    // tree[method] selects a traversal by name.
    // Give that traversal a callback that saves every number it visits.
    tree[method]((value) => values.push(value));
    return values;
}

// Keep the output labels in the order Odin asks for.
const orders = [
    ["Level", "levelOrderForEach"],
    ["Pre", "preOrderForEach"],
    ["Post", "postOrderForEach"],
    ["In", "inOrderForEach"],
];

function printOrders(tree) {
    for (const [label, method] of orders) {
        console.log(`${label}: ${collect(tree, method).join(", ")}`);
    }
}

// Start with the drawing, where we can work out the answers by hand.
const small = new Tree([7, 3, 9, 1, 5, 8, 10, 3]);
assert.equal(small.root.data, 7);
assert.equal(small.includes(5), true);
assert.equal(small.includes(6), false);

assert.equal(small.height(7), 2);
assert.equal(small.height(5), 0);
assert.equal(small.depth(5), 2);
assert.equal(small.height(99), undefined);
assert.equal(small.depth(99), undefined);

// deepEqual compares the numbers and their order across the whole list.
assert.deepEqual(collect(small, "levelOrderForEach"), [7, 3, 9, 1, 5, 8, 10]);
assert.deepEqual(collect(small, "levelOrderForEachRecursive"), [7, 3, 9, 1, 5, 8, 10]);
assert.deepEqual(collect(small, "preOrderForEach"), [7, 3, 1, 5, 9, 8, 10]);
assert.deepEqual(collect(small, "postOrderForEach"), [1, 5, 3, 8, 10, 9, 7]);
assert.deepEqual(collect(small, "inOrderForEach"), [1, 3, 5, 7, 8, 9, 10]);

// Call each required traversal without a callback to check its error message.
for (const [, method] of orders) {
    assert.throws(() => small[method](), /callback function is required/);
}

// Set up the three deletion cases, then check the links by visiting the result.
small.insert(6);
small.insert(6);      // A repeat should leave one card holding 6.
small.deleteItem(1);  // No children.
small.deleteItem(5);  // One child, 6, which must stay in the tree.
small.deleteItem(7);  // Two children. The root takes the value 8.
small.deleteItem(99); // Missing number. The tree stays the same.
assert.equal(small.root.data, 8);
assert.deepEqual(collect(small, "inOrderForEach"), [3, 6, 8, 9, 10]);

// Both sides of 30 are equally tall, but each side contains a skinny chain.
// This catches the mistake of checking only the root for balance.
const hiddenLean = new Tree([30]);
for (const value of [20, 10, 5, 40, 50, 60]) hiddenLean.insert(value);
assert.equal(hiddenLean.isBalanced(), false);

const empty = new Tree();
empty.rebalance();
assert.equal(empty.root, null);
assert.equal(empty.isBalanced(), true);
console.log("Small-tree checks passed.");

// Odin Driver Step 1 — Make 15 random whole numbers from 0 through 99.
// Math.random() returns a number from 0 up to, but never including, 1.
// Multiplying by 100 and rounding down gives the range we want.
const randomValues = Array.from({ length: 15 }, () => Math.floor(Math.random() * 100));
const tree = new Tree(randomValues);

// Odin Driver Steps 2 and 3 — Confirm balance, then print the four orders.
console.log("\nInitial tree");
const startedBalanced = tree.isBalanced();
assert.equal(startedBalanced, true);
console.log(`Balanced: ${startedBalanced}`);
printOrders(tree);

// Odin Driver Steps 4 and 5 — Grow a right-side chain and confirm it leans.
for (const value of [101, 102, 103, 104]) tree.insert(value);
const afterInsert = tree.isBalanced();
assert.equal(afterInsert, false);
console.log(`\nAfter inserting 101, 102, 103, 104 · balanced: ${afterInsert}`);

// Odin Driver Steps 6 and 7 — Rebuild, confirm balance, and check for lost values.
const before = collect(tree, "inOrderForEach");
tree.rebalance();
const afterRebuild = tree.isBalanced();
assert.equal(afterRebuild, true);
assert.deepEqual(collect(tree, "inOrderForEach"), before);

// Odin Driver Step 8 — Print the four orders again so we can see the new shape.
console.log("\nAfter rebuilding");
console.log(`Balanced: ${afterRebuild}`);
printOrders(tree);