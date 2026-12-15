# Project 17 · Binary Search Trees

A binary search tree stores numbers in cards with two links. Smaller numbers
go left and bigger numbers go right. A balanced tree keeps those paths short
so a search can skip whole branches.

**Project walkthrough** · [Full guide in Full_Stack](https://github.com/Gregwrightbjj/Full_Stack/blob/main/PROJECT_CHEAT_SHEETS/odin-binary-search-trees.md)

## Run it

Open the project folder in Ubuntu WSL with Node.js available. This project
uses Node's built-in tools, so there are no npm packages to install.

```bash
# Run the fixed checks and the random balance demo.
node main.mjs
```

Look for **Small-tree checks passed.** The random tree should report **true**
for its initial balance, **false** after the large inserts, and **true** again
after rebuilding. The random numbers can differ each time.

## Follow a search

To find `5` in the small tree, start at `7`, go left to `3`, then right to `5`.
That search skips the entire side starting at `9`.

In the random demo, `101` through `104` form a chain on the right. Rebuilding
keeps those numbers and moves the cards into shorter paths. Compare the two
`In` lines to see which values the tree holds.

| File | Job |
| --- | --- |
| `tree.mjs` | Builds the tree and handles search, changes, traversals, and balance. |
| `main.mjs` | Checks known answers and prints the random demo. |

If Node prints an assertion error, open `main.mjs` at the first failing line
and compare `actual` with `expected`.

[The Odin Project assignment](https://www.theodinproject.com/lessons/javascript-binary-search-trees)

## What you just did

You built a tree that skips whole branches during a search, then made it lean by adding `101` through `104`. You rebuilt it and checked that its first balanced result, unbalanced result, and final balanced result were `true → false → true`. The matching sorted values before and after rebuilding prove every number survived.
