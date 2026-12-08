# My Journey 1.9.0 release checks

## Content coverage

150 problems in 18 categories. All 527 approach entries have explanations and code in Java and C++. Text presence was checked for the entire catalog. Execution testing covered Binary Search.

## Accuracy lab

Six Binary Search methods compiled in both languages and passed 163 inputs per implementation. Each result was compared to an independent linear index lookup. The suite includes hits, misses, a singleton, negative values and seeded random arrays.

Run python scripts/verify-neetcode.py with javac, java and g++ available to regenerate the evidence.

## Known coverage gaps

29 problems currently have two bundled approaches. Several techniques share an asymptotic bound. Review both runtime and auxiliary space when choosing an approach.

| Category | Problems with two approaches |
| --- | --- |
| Arrays & Hashing | Group Anagrams, Encode and Decode Strings |
| Two Pointers | Valid Palindrome |
| Sliding Window | Minimum Window Substring |
| Stack | Valid Parentheses, Car Fleet |
| Binary Search | Koko Eating Bananas |
| Linked List | Add Two Numbers, Reverse Nodes In K Group |
| Trees | Subtree of Another Tree, Lowest Common Ancestor of a Binary Search Tree, Binary Tree Level Order Traversal, Binary Tree Right Side View, Count Good Nodes In Binary Tree, Binary Tree Maximum Path Sum, Serialize And Deserialize Binary Tree |
| Tries | Implement Trie Prefix Tree, Design Add And Search Words Data Structure |
| Heap / Priority Queue | Kth Largest Element In a Stream, Find Median From Data Stream |
| Backtracking | Combination Sum, Letter Combinations of a Phone Number |
| Graphs | Clone Graph, Rotting Oranges, Course Schedule |
| Advanced Graphs | Alien Dictionary |
| Intervals | Meeting Rooms |
| Math & Geometry | Multiply Strings, Detect Squares |

## Installation

The Windows x64 installer includes Electron and the study data. Reading solutions and tracking progress work offline. Original problem pages and platform lookups require connectivity. Optional local generation requires Ollama. The installer is unsigned.
