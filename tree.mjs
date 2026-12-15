// Odin Step 1 — Make one card with two empty child links.
class Node {
    // The constructor runs when we make a card with new Node(3).
    // data is the number we hand it. In this example, data is 3.
    constructor(data) {
        // this means "the card we're making right now."
        this.data = data;

        // null means this side has no card attached yet.
        this.left = null;
        this.right = null;
    }
}

export class Tree {
    // Odin Step 2 — Remember the top card so every operation knows where to start.
    constructor(values = []) {
        this.root = this.#buildTree(values);
    }

    #buildTree(values) {
        // Odin Step 3 — Remove repeats, sort numerically, then build from the middle.
        const sorted = [...new Set(values)].sort((a, b) => a - b);

        // start and end are positions in sorted, including both ends.
        function build(start, end) {
            if (start > end) return null; // This side ran out of cards.

            const middle = Math.floor((start + end) / 2);
            const node = new Node(sorted[middle]);
            node.left = build(start, middle - 1);
            node.right = build(middle + 1, end);
            return node;
        }

        return build(0, sorted.length - 1);
    }

    // Helper for Odin Steps 4, 9, and 10.
    // Find the card and count how many links we cross to reach it.
    #locate(value) {
        let node = this.root;
        let depth = 0;

        while (node !== null && node.data !== value) {
            node = value < node.data ? node.left : node.right;
            depth++;
        }

        return { node, depth };
    }

    // Odin Step 4 — Answer true when the search reaches the requested card.
    includes(value) {
        return this.#locate(value).node !== null;
    }

    insert(value) {
        // add returns the card that should now sit at this spot.
        function add(node) {
            // Odin Step 5 — Insert a value when the search reaches an empty spot.
            if (node === null) return new Node(value);

            if (value < node.data) {
                node.left = add(node.left);
            } else if (value > node.data) {
                node.right = add(node.right);
            }

            // When the value is equal, keep the existing card.
            return node;
        }

        // If the tree started empty, the new card becomes the root.
        this.root = add(this.root);
    }

    deleteItem(value) {
        // remove hands back the new starting card for this branch.
        function remove(node, target) {
            if (node === null) return null;

            if (target < node.data) {
                node.left = remove(node.left, target);
            } else if (target > node.data) {
                node.right = remove(node.right, target);
            } else {
                // Odin Step 6 — With zero or one child, hand back the surviving link.
                if (node.left === null) return node.right;
                if (node.right === null) return node.left;

                // With two children, find the smallest value on the right.
                let successor = node.right;
                while (successor.left !== null) successor = successor.left;
                node.data = successor.data;
                node.right = remove(node.right, successor.data);
            }

            return node;
        }

        // The root can change too, so save whatever remove hands back.
        this.root = remove(this.root, value);
    }

    // Odin Steps 7 and 8 both ask for an error when the callback is missing.
    #requireCallback(callback) {
        if (typeof callback !== "function") {
            throw new Error("A callback function is required.");
        }
    }

    levelOrderForEach(callback) {
        this.#requireCallback(callback);
        if (this.root === null) return;

        // An index marks the front so reading a card doesn't shift the whole array.
        const queue = [this.root];
        for (let front = 0; front < queue.length; front++) {
            // Odin Step 7 — Read the card at the front, then put its children in line.
            const node = queue[front];
            callback(node.data);
            if (node.left !== null) queue.push(node.left);
            if (node.right !== null) queue.push(node.right);
        }
    }

    levelOrderForEachRecursive(callback) {
        this.#requireCallback(callback);

        // Odin Step 7, optional — Finish one row and call visit with the next row.
        function visit(level) {
            if (level.length === 0) return;
            const next = [];

            for (const node of level) {
                callback(node.data);
                if (node.left !== null) next.push(node.left);
                if (node.right !== null) next.push(node.right);
            }

            visit(next);
        }

        if (this.root !== null) visit([this.root]);
    }

    #walk(node, order, callback) {
        if (node === null) return;

        // Odin Step 8 — Move the moment we read the card.
        if (order === "pre") callback(node.data);
        this.#walk(node.left, order, callback);
        if (order === "in") callback(node.data);
        this.#walk(node.right, order, callback);
        if (order === "post") callback(node.data);
    }

    inOrderForEach(callback) {
        this.#requireCallback(callback);
        this.#walk(this.root, "in", callback);
    }

    preOrderForEach(callback) {
        this.#requireCallback(callback);
        this.#walk(this.root, "pre", callback);
    }

    postOrderForEach(callback) {
        this.#requireCallback(callback);
        this.#walk(this.root, "post", callback);
    }

    height(value) {
        const { node } = this.#locate(value);
        if (node === null) return undefined;

        // Odin Step 9 — Measure the longest path downward from the requested card.
        function measure(branch) {
            if (branch === null) return -1;
            return 1 + Math.max(measure(branch.left), measure(branch.right));
        }

        return measure(node);
    }

    // Odin Step 10 — Count how many links the search crossed from the root.
    depth(value) {
        const { node, depth } = this.#locate(value);
        return node === null ? undefined : depth;
    }

    isBalanced() {
        // check hands back a height when a branch is balanced.
        // It hands back null when a card in that branch fails the balance rule.
        function check(node) {
            if (node === null) return -1;

            // Odin Step 11 — Check both sides at every card, even below the root.
            const left = check(node.left);
            const right = check(node.right);
            if (left === null || right === null || Math.abs(left - right) > 1) {
                return null;
            }

            return 1 + Math.max(left, right);
        }

        return check(this.root) !== null;
    }

    rebalance() {
        // Odin Step 12 — Collect the current numbers and rebuild from their middle.
        const values = [];
        this.inOrderForEach((value) => values.push(value));
        this.root = this.#buildTree(values);
    }
}