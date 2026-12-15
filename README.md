# Project 17 · Binary Search Trees

Imagine a set of numbered cards linked together. At every card, the smaller numbers are on the left and the bigger ones are on the right. That rule lets you skip a whole side when you search. A **balanced** tree keeps those paths short, so finding, adding, or removing a card can take fewer steps. Odin asks you to build one, make it lean, then rebuild it so it stands evenly again.

**Project walkthrough** · [Full guide in Full_Stack](https://github.com/Gregwrightbjj/Full_Stack/blob/main/PROJECT_CHEAT_SHEETS/odin-binary-search-trees.md)

## Follow a search

<a href="docs/diagrams/bst-find-five.svg"><img src="docs/diagrams/bst-find-five.svg" alt="The highlighted search path goes from 7 to 3 to 5" width="100%"></a>

**How to read it.** Start at the top card, `7`. You want `5`. Since `5` is smaller than `7`, follow the left line to `3`. Since `5` is bigger than `3`, follow the right line and find it. You visited three cards and skipped the entire side starting at `9`.

## Run the checks

Node.js runs both scripts and supplies the tool that checks the answers. No npm packages are needed.

Open Ubuntu WSL. If you already have the project folder, skip the clone command and enter your existing copy.

```bash
# Clone the project into an odin-binary-search-trees folder.
git clone https://github.com/Gregwrightbjj/odin-binary-search-trees.git

# Enter the cloned folder so Node can find main.mjs.
cd odin-binary-search-trees

# Confirm Node is available in WSL. Expect a version starting with v.
node --version

# Run the small-tree checks and the random balance demo.
node main.mjs
```

The test checks known answers on a small tree first. The demo then builds a random tree, makes one side too long, and rebuilds it. The lines below are excerpts. Your run also prints four visit orders under **Initial tree** and **After rebuilding**, and the random values will vary.

```text
Small-tree checks passed.

Initial tree
Balanced: true

After inserting 101, 102, 103, 104 · balanced: false

After rebuilding
Balanced: true
```

Read the three balance results in order. The tree starts balanced, becomes unbalanced after adding four large numbers on the right, and becomes balanced again after rebuilding. Compare the two `In` lines, which print the numbers in sorted order. The second should contain the first list plus `101, 102, 103, 104`.

## Project files

| File | Job |
| --- | --- |
| `tree.mjs` | Builds the tree and handles search, changes, traversals, and balance. |
| `main.mjs` | Checks known answers and prints the random demo. |

## If a check fails

If Node cannot find `main.mjs`, check that both scripts are in `odin-binary-search-trees` and that your terminal is in that folder. If Node prints an assertion error, open `main.mjs` at the first failing line and compare `actual` with `expected`.

[The Odin Project assignment](https://www.theodinproject.com/lessons/javascript-binary-search-trees)

## What you just did

You built a tree that skips whole branches during a search, then made it lean by adding `101` through `104`. You rebuilt it and checked that its first balanced result, unbalanced result, and final balanced result were `true → false → true`. The matching sorted values before and after rebuilding prove every number survived.
