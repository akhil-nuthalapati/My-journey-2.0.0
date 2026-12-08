# Source and offline data inventory

[Function reference](README.md) · [Storage model](../database.md)

## First-party source and configuration

- [README.md](../../README.md)
- [package.json](../../package.json)
- [package-lock.json](../../package-lock.json)
- [index.html](../../index.html)
- [.gitignore](../../.gitignore)
- [src/data/accuracy-results.json](../../src/data/accuracy-results.json) — 1 top-level keys
- [src/data/chapter-notes.json](../../src/data/chapter-notes.json) — 12 top-level keys
- [src/data/chapter-problems.json](../../src/data/chapter-problems.json) — 12 top-level keys
- [src/data/difficulty-map.json](../../src/data/difficulty-map.json) — 801 top-level keys
- [src/data/neetcode-index.json](../../src/data/neetcode-index.json) — 150 top-level entries
- [src/data/practice-briefs.json](../../src/data/practice-briefs.json) — 150 top-level keys
- [src/main/code-runner.cjs](../../src/main/code-runner.cjs)
- [src/main/desktop.cjs](../../src/main/desktop.cjs)
- [src/main/ollama-setup.cjs](../../src/main/ollama-setup.cjs)
- [src/main/preload.cjs](../../src/main/preload.cjs)
- [src/main/solutions.cjs](../../src/main/solutions.cjs)
- [src/main/study-services.cjs](../../src/main/study-services.cjs)
- [src/renderer/app.js](../../src/renderer/app.js)
- [src/renderer/atmosphere.js](../../src/renderer/atmosphere.js)
- [src/renderer/chapters.js](../../src/renderer/chapters.js)
- [src/renderer/companions.js](../../src/renderer/companions.js)
- [src/renderer/curriculum.js](../../src/renderer/curriculum.js)
- [src/renderer/dsa-library.js](../../src/renderer/dsa-library.js)
- [src/renderer/forest.js](../../src/renderer/forest.js)
- [src/renderer/model-picker.js](../../src/renderer/model-picker.js)
- [src/renderer/neetcode.js](../../src/renderer/neetcode.js)
- [src/renderer/platforms.js](../../src/renderer/platforms.js)
- [src/renderer/playground.js](../../src/renderer/playground.js)
- [src/renderer/practice-workspace.js](../../src/renderer/practice-workspace.js)
- [src/renderer/practice.js](../../src/renderer/practice.js)
- [src/renderer/solution-page.js](../../src/renderer/solution-page.js)
- [src/renderer/sql-worker.js](../../src/renderer/sql-worker.js)
- [src/renderer/study-assistant.js](../../src/renderer/study-assistant.js)
- [src/renderer/study-studio.js](../../src/renderer/study-studio.js)
- [src/renderer/study.js](../../src/renderer/study.js)
- [src/renderer/subject-library.js](../../src/renderer/subject-library.js)
- [src/renderer/systems-library.js](../../src/renderer/systems-library.js)
- [src/renderer/tour.js](../../src/renderer/tour.js)
- [src/renderer/tracks.js](../../src/renderer/tracks.js)
- [src/renderer/workspace-tools.js](../../src/renderer/workspace-tools.js)
- [src/renderer/worlds.js](../../src/renderer/worlds.js)
- [src/styles/study-update.css](../../src/styles/study-update.css)
- [src/styles/style.css](../../src/styles/style.css)
- [src/styles/workspace.css](../../src/styles/workspace.css)
- [src/styles/world.css](../../src/styles/world.css)
- [tests/smoke.cjs](../../tests/smoke.cjs)
- [tests/test-study-tools.cjs](../../tests/test-study-tools.cjs)
- [scripts/build-editorials.py](../../scripts/build-editorials.py)
- [scripts/capture-docs.cjs](../../scripts/capture-docs.cjs)
- [scripts/document-reference.mjs](../../scripts/document-reference.mjs)
- [scripts/import-neetcode.py](../../scripts/import-neetcode.py)
- [scripts/neetcode_extras.py](../../scripts/neetcode_extras.py)
- [scripts/verify-neetcode.py](../../scripts/verify-neetcode.py)
- [assets/journey.ico](../../assets/journey.ico)

## Bundled editorial and media files

Each link opens the complete stored asset, including source attribution and code where present. Editorial implementations are study content; the app functions used to load them appear in the function reference.

| Asset | Contents |
| --- | --- |
| [public/journey.png](../../public/journey.png) | Static resource or license |
| [public/neetcode/3sum.json](../../public/neetcode/3sum.json) | 3 methods — Brute Force, Hash Map, Two Pointers |
| [public/neetcode/add-two-numbers.json](../../public/neetcode/add-two-numbers.json) | 2 methods — Recursion, Iteration |
| [public/neetcode/alien-dictionary.json](../../public/neetcode/alien-dictionary.json) | 2 methods — Depth First Search, Topological Sort (Kahn's Algorithm) |
| [public/neetcode/balanced-binary-tree.json](../../public/neetcode/balanced-binary-tree.json) | 3 methods — Brute Force, Depth First Search, Iterative DFS |
| [public/neetcode/best-time-to-buy-and-sell-stock-with-cooldown.json](../../public/neetcode/best-time-to-buy-and-sell-stock-with-cooldown.json) | 4 methods — Recursion, Dynamic Programming (Top-Down), Dynamic Programming (Bottom-Up), Dynamic Programming (Space Optimized) |
| [public/neetcode/best-time-to-buy-and-sell-stock.json](../../public/neetcode/best-time-to-buy-and-sell-stock.json) | 3 methods — Brute Force, Two Pointers, Dynamic Programming |
| [public/neetcode/binary-search.json](../../public/neetcode/binary-search.json) | 6 methods — Brute force · linear scan, Recursive Binary Search, Iterative Binary Search, Upper Bound, Lower Bound, Built-In Function |
| [public/neetcode/binary-tree-level-order-traversal.json](../../public/neetcode/binary-tree-level-order-traversal.json) | 2 methods — Depth First Search, Breadth First Search |
| [public/neetcode/binary-tree-maximum-path-sum.json](../../public/neetcode/binary-tree-maximum-path-sum.json) | 2 methods — Depth First Search, Depth First Search (Optimal) |
| [public/neetcode/binary-tree-right-side-view.json](../../public/neetcode/binary-tree-right-side-view.json) | 2 methods — Depth First Search, Breadth First Search |
| [public/neetcode/burst-balloons.json](../../public/neetcode/burst-balloons.json) | 3 methods — Brute Force (Recursion), Dynamic Programming (Top-Down), Dynamic Programming (Bottom-Up) |
| [public/neetcode/car-fleet.json](../../public/neetcode/car-fleet.json) | 2 methods — Stack, Iteration |
| [public/neetcode/cheapest-flights-within-k-stops.json](../../public/neetcode/cheapest-flights-within-k-stops.json) | 3 methods — Dijkstra's Algorithm, Bellman Ford Algorithm, Shortest Path Faster Algorithm |
| [public/neetcode/climbing-stairs.json](../../public/neetcode/climbing-stairs.json) | 6 methods — Recursion, Dynamic Programming (Top-Down), Dynamic Programming (Bottom-Up), Dynamic Programming (Space Optimized), Matrix Exponentiation, Math |
| [public/neetcode/clone-graph.json](../../public/neetcode/clone-graph.json) | 2 methods — Depth First Seacrh, Breadth First Search |
| [public/neetcode/coin-change-ii.json](../../public/neetcode/coin-change-ii.json) | 5 methods — Recursion, Dynamic Programming (Top-Down), Dynamic Programming (Bottom-Up), Dynamic Programming (Space Optimized), Dynamic Programming (Optimal) |
| [public/neetcode/coin-change.json](../../public/neetcode/coin-change.json) | 4 methods — Recursion, Dynamic Programming (Top-Down), Dynamic Programming (Bottom-Up), Breadth First Search |
| [public/neetcode/combination-sum-ii.json](../../public/neetcode/combination-sum-ii.json) | 4 methods — Brute Force, Backtracking, Backtracking (Hash Map), Backtracking (Optimal) |
| [public/neetcode/combination-sum.json](../../public/neetcode/combination-sum.json) | 2 methods — Backtracking, Backtracking (Optimal) |
| [public/neetcode/construct-binary-tree-from-preorder-and-inorder-traversal.json](../../public/neetcode/construct-binary-tree-from-preorder-and-inorder-traversal.json) | 4 methods — Depth First Search (May Exceed Time Limit), Hash Map + Depth First Search, Depth First Search (Optimal), Morris Traversal |
| [public/neetcode/container-with-most-water.json](../../public/neetcode/container-with-most-water.json) | 3 methods — Brute Force, Better · skip dominated partners, Two Pointers |
| [public/neetcode/contains-duplicate.json](../../public/neetcode/contains-duplicate.json) | 4 methods — Brute Force, Sorting, Hash Set, Hash Set Length |
| [public/neetcode/copy-list-with-random-pointer.json](../../public/neetcode/copy-list-with-random-pointer.json) | 5 methods — Recursion + Hash Map, Hash Map (Two Pass), Hash Map (One Pass), Space Optimized - I, Space Optimized - II |
| [public/neetcode/count-good-nodes-in-binary-tree.json](../../public/neetcode/count-good-nodes-in-binary-tree.json) | 2 methods — Depth First Search, Breadth First Search |
| [public/neetcode/counting-bits.json](../../public/neetcode/counting-bits.json) | 5 methods — Bit Manipulation - I, Bit Manipulation - II, In-Built Function, Bit Manipulation (DP), Bit Manipulation (Optimal) |
| [public/neetcode/course-schedule-ii.json](../../public/neetcode/course-schedule-ii.json) | 3 methods — Cycle Detection (DFS), Topological Sort (Kahn's Algorithm), Topological Sort (DFS) |
| [public/neetcode/course-schedule.json](../../public/neetcode/course-schedule.json) | 2 methods — Cycle Detection (DFS), Topological Sort (Kahn's Algorithm) |
| [public/neetcode/daily-temperatures.json](../../public/neetcode/daily-temperatures.json) | 3 methods — Brute Force, Stack, Dynamic Programming |
| [public/neetcode/decode-ways.json](../../public/neetcode/decode-ways.json) | 4 methods — Recursion, Dynamic Programming (Top-Down), Dynamic Programming (Bottom-Up), Dynamic Programming (Space Optimized) |
| [public/neetcode/design-add-and-search-words-data-structure.json](../../public/neetcode/design-add-and-search-words-data-structure.json) | 2 methods — Brute Force, Depth First Search (Trie) |
| [public/neetcode/design-twitter.json](../../public/neetcode/design-twitter.json) | 3 methods — Sorting, Heap, Heap (Optimal) |
| [public/neetcode/detect-squares.json](../../public/neetcode/detect-squares.json) | 2 methods — Hash Map - I, Hash Map - II |
| [public/neetcode/diameter-of-binary-tree.json](../../public/neetcode/diameter-of-binary-tree.json) | 3 methods — Brute Force, Depth First Search, Iterative DFS |
| [public/neetcode/distinct-subsequences.json](../../public/neetcode/distinct-subsequences.json) | 5 methods — Recursion, Dynamic Programming (Top-Down), Dynamic Programming (Bottom-Up), Dynamic Programming (Space Optimized), Dynamic Programming (Optimal) |
| [public/neetcode/edit-distance.json](../../public/neetcode/edit-distance.json) | 5 methods — Recursion, Dynamic Programming (Top-Down), Dynamic Programming (Bottom-Up), Dynamic Programming (Space Optimized), Dynamic Programming (Optimal) |
| [public/neetcode/encode-and-decode-strings.json](../../public/neetcode/encode-and-decode-strings.json) | 2 methods — Encoding & Decoding, Encoding & Decoding (Optimal) |
| [public/neetcode/evaluate-reverse-polish-notation.json](../../public/neetcode/evaluate-reverse-polish-notation.json) | 4 methods — Brute Force, Doubly Linked List, Recursion, Stack |
| [public/neetcode/find-median-from-data-stream.json](../../public/neetcode/find-median-from-data-stream.json) | 2 methods — Sorting, Heap |
| [public/neetcode/find-minimum-in-rotated-sorted-array.json](../../public/neetcode/find-minimum-in-rotated-sorted-array.json) | 3 methods — Brute Force, Binary Search, Binary Search (Lower Bound) |
| [public/neetcode/find-the-duplicate-number.json](../../public/neetcode/find-the-duplicate-number.json) | 7 methods — Sorting, Hash Set, Array, Negative Marking, Binary Search, Bit Manipulation, Fast And Slow Pointers |
| [public/neetcode/gas-station.json](../../public/neetcode/gas-station.json) | 3 methods — Brute Force, Two Pointers, Greedy |
| [public/neetcode/generate-parentheses.json](../../public/neetcode/generate-parentheses.json) | 3 methods — Brute Force, Backtracking, Dynamic Programming |
| [public/neetcode/graph-valid-tree.json](../../public/neetcode/graph-valid-tree.json) | 3 methods — Cycle Detection (DFS), Breadth First Search, Disjoint Set Union |
| [public/neetcode/group-anagrams.json](../../public/neetcode/group-anagrams.json) | 2 methods — Sorting, Hash Table |
| [public/neetcode/hand-of-straights.json](../../public/neetcode/hand-of-straights.json) | 4 methods — Sorting, Heap, Ordered Map, Hash Map |
| [public/neetcode/happy-number.json](../../public/neetcode/happy-number.json) | 3 methods — Hash Set, Fast And Slow Pointers - I, Fast And Slow Pointers - II |
| [public/neetcode/house-robber-ii.json](../../public/neetcode/house-robber-ii.json) | 4 methods — Recursion, Dynamic Programming (Top-Down), Dynamic Programming (Bottom-Up), Dynamic Programming (Space Optimized) |
| [public/neetcode/house-robber.json](../../public/neetcode/house-robber.json) | 4 methods — Recursion, Dynamic Programming (Top-Down), Dynamic Programming (Bottom-Up), Dynamic Programming (Space Optimized) |
| [public/neetcode/implement-trie-prefix-tree.json](../../public/neetcode/implement-trie-prefix-tree.json) | 2 methods — Prefix Tree (Array), Prefix Tree (Hash Map) |
| [public/neetcode/insert-interval.json](../../public/neetcode/insert-interval.json) | 3 methods — Linear Search, Binary Search, Greedy |
| [public/neetcode/interleaving-string.json](../../public/neetcode/interleaving-string.json) | 5 methods — Recursion, Dynamic Programming (Top-Down), Dynamic Programming (Bottom-Up), Dynamic Programming (Space Optimized), Dynamic Programming (Optimal) |
| [public/neetcode/invert-binary-tree.json](../../public/neetcode/invert-binary-tree.json) | 3 methods — Breadth First Search, Depth First Search, Iterative DFS |
| [public/neetcode/jump-game-ii.json](../../public/neetcode/jump-game-ii.json) | 4 methods — Recursion, Dynamic Programming (Top-Down), Dynamic Programming (Bottom-Up), Breadth First Search (Greedy) |
| [public/neetcode/jump-game.json](../../public/neetcode/jump-game.json) | 4 methods — Recursion, Dynamic Programming (Top-Down), Dynamic Programming (Bottom-Up), Greedy |
| [public/neetcode/k-closest-points-to-origin.json](../../public/neetcode/k-closest-points-to-origin.json) | 4 methods — Sorting, Min-Heap, Max Heap, Quick Select |
| [public/neetcode/koko-eating-bananas.json](../../public/neetcode/koko-eating-bananas.json) | 2 methods — Brute Force, Binary Search |
| [public/neetcode/kth-largest-element-in-a-stream.json](../../public/neetcode/kth-largest-element-in-a-stream.json) | 2 methods — Sorting, Min-Heap |
| [public/neetcode/kth-largest-element-in-an-array.json](../../public/neetcode/kth-largest-element-in-an-array.json) | 4 methods — Sorting, Min-Heap, Quick Select, Quick Select (Optimal) |
| [public/neetcode/kth-smallest-element-in-a-bst.json](../../public/neetcode/kth-smallest-element-in-a-bst.json) | 5 methods — Brute Force, Inorder Traversal, Recursive DFS (Optimal), Iterative DFS (Optimal), Morris Traversal |
| [public/neetcode/largest-rectangle-in-histogram.json](../../public/neetcode/largest-rectangle-in-histogram.json) | 5 methods — Brute Force, Divide And Conquer (Segment Tree), Stack, Stack (One Pass), Stack (Optimal) |
| [public/neetcode/last-stone-weight.json](../../public/neetcode/last-stone-weight.json) | 4 methods — Sorting, Binary Search, Heap, Bucket Sort |
| [public/neetcode/letter-combinations-of-a-phone-number.json](../../public/neetcode/letter-combinations-of-a-phone-number.json) | 2 methods — Backtracking, Iteration |
| [public/neetcode/LICENSE.txt](../../public/neetcode/LICENSE.txt) | Static resource or license |
| [public/neetcode/linked-list-cycle.json](../../public/neetcode/linked-list-cycle.json) | 3 methods — Brute force · rescan the visited prefix, Hash Set, Fast And Slow Pointers |
| [public/neetcode/longest-common-subsequence.json](../../public/neetcode/longest-common-subsequence.json) | 5 methods — Recursion, Dynamic Programming (Top-Down), Dynamic Programming (Bottom-Up), Dynamic Programming (Space Optimized), Dynamic Programming (Optimal) |
| [public/neetcode/longest-consecutive-sequence.json](../../public/neetcode/longest-consecutive-sequence.json) | 4 methods — Brute Force (May Exceed Time Limit), Sorting, Hash Set, Hash Map |
| [public/neetcode/longest-increasing-path-in-a-matrix.json](../../public/neetcode/longest-increasing-path-in-a-matrix.json) | 3 methods — Recursion, Dynamic Programming (Top-Down), Topological Sort (Kahn's Algorithm) |
| [public/neetcode/longest-increasing-subsequence.json](../../public/neetcode/longest-increasing-subsequence.json) | 7 methods — Recursion, Dynamic Programming (Top-Down) - I, Dynamic Programming (Top-Down) - II, Dynamic Programming (Bottom-Up) - I, Dynamic Programming (Bottom-Up) - II, Segment Tree, Dynamic Programming + Binary Search |
| [public/neetcode/longest-palindromic-substring.json](../../public/neetcode/longest-palindromic-substring.json) | 4 methods — Brute Force, Dynamic Programming, Two Pointers, Manacher's Algorithm |
| [public/neetcode/longest-repeating-character-replacement.json](../../public/neetcode/longest-repeating-character-replacement.json) | 3 methods — Brute Force, Sliding Window, Sliding Window (Optimal) |
| [public/neetcode/longest-substring-without-repeating-characters.json](../../public/neetcode/longest-substring-without-repeating-characters.json) | 3 methods — Brute Force, Sliding Window, Sliding Window (Optimal) |
| [public/neetcode/lowest-common-ancestor-of-a-binary-search-tree.json](../../public/neetcode/lowest-common-ancestor-of-a-binary-search-tree.json) | 2 methods — Recursion, Iteration |
| [public/neetcode/lru-cache.json](../../public/neetcode/lru-cache.json) | 3 methods — Brute Force, Doubly Linked List, Built-In Data Structure |
| [public/neetcode/max-area-of-island.json](../../public/neetcode/max-area-of-island.json) | 3 methods — Depth First Search, Breadth First Search, Disjoint Set Union |
| [public/neetcode/maximum-depth-of-binary-tree.json](../../public/neetcode/maximum-depth-of-binary-tree.json) | 3 methods — Recursive DFS, Iterative DFS (Stack), Breadth First Search |
| [public/neetcode/maximum-product-subarray.json](../../public/neetcode/maximum-product-subarray.json) | 4 methods — Brute Force, Sliding Window, Kadane's Algorithm, Prefix & Suffix |
| [public/neetcode/maximum-subarray.json](../../public/neetcode/maximum-subarray.json) | 7 methods — Brute Force, Recursion, Dynamic Programming (Top-Down), Dynamic Programming (Bottom-Up), Dynamic Programming (Space Optimized), Kadane's Algorithm, Divide & Conquer |
| [public/neetcode/median-of-two-sorted-arrays.json](../../public/neetcode/median-of-two-sorted-arrays.json) | 4 methods — Brute Force, Two Pointers, Binary Search, Binary Search (Optimal) |
| [public/neetcode/meeting-rooms-ii.json](../../public/neetcode/meeting-rooms-ii.json) | 4 methods — Min Heap, Sweep Line Algorithm, Two Pointers, Greedy |
| [public/neetcode/meeting-rooms.json](../../public/neetcode/meeting-rooms.json) | 2 methods — Brute Force, Sorting |
| [public/neetcode/merge-intervals.json](../../public/neetcode/merge-intervals.json) | 3 methods — Sorting, Sweep Line Algorithm, Greedy |
| [public/neetcode/merge-k-sorted-lists.json](../../public/neetcode/merge-k-sorted-lists.json) | 6 methods — Brute Force, Iteration, Merge Lists One By One, Heap, Divide And Conquer (Recursion), Divide And Conquer (Iteration) |
| [public/neetcode/merge-triplets-to-form-target-triplet.json](../../public/neetcode/merge-triplets-to-form-target-triplet.json) | 3 methods — Brute force · enumerate witness triples, Greedy, Greedy (Optimal) |
| [public/neetcode/merge-two-sorted-lists.json](../../public/neetcode/merge-two-sorted-lists.json) | 3 methods — Brute force · insert nodes individually, Recursion, Iteration |
| [public/neetcode/min-cost-climbing-stairs.json](../../public/neetcode/min-cost-climbing-stairs.json) | 4 methods — Recursion, Dynamic Programming (Top-Down), Dynamic Programming (Bottom-Up), Dynamic Programming (Space Optimized) |
| [public/neetcode/min-cost-to-connect-all-points.json](../../public/neetcode/min-cost-to-connect-all-points.json) | 3 methods — Kruskal's Algorithm, Prim's Algorithm, Prim's Algorithm (Optimal) |
| [public/neetcode/min-stack.json](../../public/neetcode/min-stack.json) | 3 methods — Brute Force, Two Stacks, One Stack |
| [public/neetcode/minimum-interval-to-include-each-query.json](../../public/neetcode/minimum-interval-to-include-each-query.json) | 4 methods — Brute Force, Sweep Line Algorithm, Min Heap, Min Segment Tree (Lazy Propagation) |
| [public/neetcode/minimum-window-substring.json](../../public/neetcode/minimum-window-substring.json) | 2 methods — Brute Force, Sliding Window |
| [public/neetcode/missing-number.json](../../public/neetcode/missing-number.json) | 4 methods — Sorting, Hash Set, Bitwise XOR, Math |
| [public/neetcode/multiply-strings.json](../../public/neetcode/multiply-strings.json) | 2 methods — Multiplication & Addition, Multiplication |
| [public/neetcode/n-queens.json](../../public/neetcode/n-queens.json) | 4 methods — Backtracking, Backtracking (Hash Set), Backtracking (Visited Array), Backtracking (Bit Mask) |
| [public/neetcode/network-delay-time.json](../../public/neetcode/network-delay-time.json) | 5 methods — Depth First Search, Floyd Warshall Algorithm, Bellman Ford Algorithm, Shortest Path Faster Algorithm, Dijkstra's Algorithm |
| [public/neetcode/non-overlapping-intervals.json](../../public/neetcode/non-overlapping-intervals.json) | 6 methods — Recursion, Dynamic Programming (Top-Down), Dynamic Programming (Bottom-Up), Dynamic Programming (Binary Search), Greedy (Sort By Start), Greedy (Sort By End) |
| [public/neetcode/number-of-1-bits.json](../../public/neetcode/number-of-1-bits.json) | 4 methods — Bit Mask - I, Bit Mask - II, Bit Mask (Optimal), Built-In Function |
| [public/neetcode/number-of-connected-components-in-an-undirected-graph.json](../../public/neetcode/number-of-connected-components-in-an-undirected-graph.json) | 3 methods — Depth First Search, Breadth First Search, Disjoint Set Union (Rank &#124; Size) |
| [public/neetcode/number-of-islands.json](../../public/neetcode/number-of-islands.json) | 3 methods — Depth First Search, Breadth First Search, Disjoint Set Union |
| [public/neetcode/pacific-atlantic-water-flow.json](../../public/neetcode/pacific-atlantic-water-flow.json) | 3 methods — Brute Force (Backtracking) (Time Limit Exceeded), Depth First Search, Breadth First Search |
| [public/neetcode/palindrome-partitioning.json](../../public/neetcode/palindrome-partitioning.json) | 4 methods — Backtracking - I, Backtracking - II, Backtracking (DP), Recursion |
| [public/neetcode/palindromic-substrings.json](../../public/neetcode/palindromic-substrings.json) | 5 methods — Brute Force, Dynamic Programming, Two Pointers, Two Pointers (Optimal), Manacher's Algorithm |
| [public/neetcode/partition-equal-subset-sum.json](../../public/neetcode/partition-equal-subset-sum.json) | 7 methods — Recursion, Dynamic Programming (Top-Down), Dynamic Programming (Bottom-Up), Dynamic Programming (Space Optimized), Dynamic Programming (Hash Set), Dynamic Programming (Optimal), Dynamic Programming (Bitset) |
| [public/neetcode/partition-labels.json](../../public/neetcode/partition-labels.json) | 3 methods — Brute force · test every cut, Better · cache final occurrences, Two Pointers (Greedy) |
| [public/neetcode/permutation-in-string.json](../../public/neetcode/permutation-in-string.json) | 3 methods — Brute Force, Hash Table, Sliding Window |
| [public/neetcode/permutations.json](../../public/neetcode/permutations.json) | 5 methods — Recursion, Iteration, Backtracking, Backtracking (Bit Mask), Backtracking (Optimal) |
| [public/neetcode/plus-one.json](../../public/neetcode/plus-one.json) | 3 methods — Recursion, Iteration - I, Iteration - II |
| [public/neetcode/powx-n.json](../../public/neetcode/powx-n.json) | 3 methods — Brute Force, Binary Exponentiation (Recursive), Binary Exponentiation (Iterative) |
| [public/neetcode/product-of-array-except-self.json](../../public/neetcode/product-of-array-except-self.json) | 4 methods — Brute Force, Division, Prefix & Suffix, Prefix & Suffix (Optimal) |
| [public/neetcode/reconstruct-itinerary.json](../../public/neetcode/reconstruct-itinerary.json) | 3 methods — Depth First Search, Hierholzer's Algorithm (Recursion), Hierholzer's Algorithm (Iteration) |
| [public/neetcode/redundant-connection.json](../../public/neetcode/redundant-connection.json) | 4 methods — Cycle Detection (DFS), Depth First Search (Optimal), Topological Sort (Kahn's Algorithm), Disjoint Set Union |
| [public/neetcode/regular-expression-matching.json](../../public/neetcode/regular-expression-matching.json) | 5 methods — Recursion, Dynamic Programming (Top-Down), Dynamic Programming (Bottom-Up), Dynamic Programming (Space Optimized), Dynamic Programming (Optimal) |
| [public/neetcode/remove-nth-node-from-end-of-list.json](../../public/neetcode/remove-nth-node-from-end-of-list.json) | 4 methods — Brute Force, Iteration (Two Pass), Recursion, Two Pointers |
| [public/neetcode/reorder-list.json](../../public/neetcode/reorder-list.json) | 3 methods — Brute Force, Recursion, Reverse And Merge |
| [public/neetcode/reverse-bits.json](../../public/neetcode/reverse-bits.json) | 3 methods — Brute Force, Bit Manipulation, Bit Manipulation (Optimal) |
| [public/neetcode/reverse-integer.json](../../public/neetcode/reverse-integer.json) | 3 methods — Brute Force, Recursion, Iteration |
| [public/neetcode/reverse-linked-list.json](../../public/neetcode/reverse-linked-list.json) | 3 methods — Brute force · remove the tail repeatedly, Recursion, Iteration |
| [public/neetcode/reverse-nodes-in-k-group.json](../../public/neetcode/reverse-nodes-in-k-group.json) | 2 methods — Recursion, Iteration |
| [public/neetcode/rotate-image.json](../../public/neetcode/rotate-image.json) | 3 methods — Brute Force, Rotate By Four Cells, Reverse And Transpose |
| [public/neetcode/rotting-oranges.json](../../public/neetcode/rotting-oranges.json) | 2 methods — Breadth First Search, Breadth First Search (No Queue) |
| [public/neetcode/same-tree.json](../../public/neetcode/same-tree.json) | 3 methods — Depth First Search, Iterative DFS, Breadth First Search |
| [public/neetcode/search-a-2d-matrix.json](../../public/neetcode/search-a-2d-matrix.json) | 4 methods — Brute Force, Staircase Search, Binary Search, Binary Search (One Pass) |
| [public/neetcode/search-in-rotated-sorted-array.json](../../public/neetcode/search-in-rotated-sorted-array.json) | 4 methods — Brute Force, Binary Search, Binary Search (Two Pass), Binary Search (One Pass) |
| [public/neetcode/serialize-and-deserialize-binary-tree.json](../../public/neetcode/serialize-and-deserialize-binary-tree.json) | 2 methods — Depth First Search, Breadth First Search |
| [public/neetcode/set-matrix-zeroes.json](../../public/neetcode/set-matrix-zeroes.json) | 3 methods — Brute Force, Iteration, Iteration (Space Optimized) |
| [public/neetcode/single-number.json](../../public/neetcode/single-number.json) | 4 methods — Brute Force, Hash Set, Sorting, Bit Manipulation |
| [public/neetcode/sliding-window-maximum.json](../../public/neetcode/sliding-window-maximum.json) | 5 methods — Brute Force, Segment Tree, Heap, Dynamic Programming, Deque |
| [public/neetcode/spiral-matrix.json](../../public/neetcode/spiral-matrix.json) | 3 methods — Recursion, Iteration, Iteration (Optimal) |
| [public/neetcode/subsets-ii.json](../../public/neetcode/subsets-ii.json) | 4 methods — Brute Force, Backtracking - I, Backtracking - II, Iteration |
| [public/neetcode/subsets.json](../../public/neetcode/subsets.json) | 3 methods — Backtracking, Iteration, Bit Manipulation |
| [public/neetcode/subtree-of-another-tree.json](../../public/neetcode/subtree-of-another-tree.json) | 2 methods — Depth First Search (DFS), Serialization And Pattern Matching |
| [public/neetcode/sum-of-two-integers.json](../../public/neetcode/sum-of-two-integers.json) | 3 methods — Brute Force, Bit Manipulation, Bit Manipulation (Optimal) |
| [public/neetcode/surrounded-regions.json](../../public/neetcode/surrounded-regions.json) | 3 methods — Depth First Search, Breadth First Search, Disjoint Set Union |
| [public/neetcode/swim-in-rising-water.json](../../public/neetcode/swim-in-rising-water.json) | 5 methods — Brute Force, Depth First Search, Binary Search + DFS, Dijkstra's Algorithm, Kruskal's Algorithm |
| [public/neetcode/target-sum.json](../../public/neetcode/target-sum.json) | 4 methods — Recursion, Dynamic Programming (Top-Down), Dynamic Programming (Bottom-Up), Dynamic Programming (Space Optimized) |
| [public/neetcode/task-scheduler.json](../../public/neetcode/task-scheduler.json) | 4 methods — Brute Force, Max-Heap, Greedy, Math |
| [public/neetcode/time-based-key-value-store.json](../../public/neetcode/time-based-key-value-store.json) | 3 methods — Brute Force, Binary Search (Sorted Map), Binary Search (Array) |
| [public/neetcode/top-k-frequent-elements.json](../../public/neetcode/top-k-frequent-elements.json) | 3 methods — Sorting, Min-Heap, Bucket Sort |
| [public/neetcode/trapping-rain-water.json](../../public/neetcode/trapping-rain-water.json) | 4 methods — Brute Force, Prefix & Suffix Arrays, Stack, Two Pointers |
| [public/neetcode/two-sum-ii-input-array-is-sorted.json](../../public/neetcode/two-sum-ii-input-array-is-sorted.json) | 4 methods — Brute Force, Binary Search, Hash Map, Two Pointers |
| [public/neetcode/two-sum.json](../../public/neetcode/two-sum.json) | 4 methods — Brute Force, Sorting, Hash Map (Two Pass), Hash Map (One Pass) |
| [public/neetcode/unique-paths.json](../../public/neetcode/unique-paths.json) | 6 methods — Recursion, Dynamic Programming (Top-Down), Dynamic Programming (Bottom-Up), Dynamic Programming (Space Optimized), Dynamic Programming (Optimal), Math |
| [public/neetcode/valid-anagram.json](../../public/neetcode/valid-anagram.json) | 3 methods — Sorting, Hash Map, Hash Table (Using Array) |
| [public/neetcode/valid-palindrome.json](../../public/neetcode/valid-palindrome.json) | 2 methods — Reverse String, Two Pointers |
| [public/neetcode/valid-parentheses.json](../../public/neetcode/valid-parentheses.json) | 2 methods — Brute Force, Stack |
| [public/neetcode/valid-parenthesis-string.json](../../public/neetcode/valid-parenthesis-string.json) | 6 methods — Recursion, Dynamic Programming (Top-Down), Dynamic Programming (Bottom-Up), Dynamic Programming (Space Optimized), Stack, Greedy |
| [public/neetcode/valid-sudoku.json](../../public/neetcode/valid-sudoku.json) | 3 methods — Brute Force, Hash Set (One Pass), Bitmask |
| [public/neetcode/validate-binary-search-tree.json](../../public/neetcode/validate-binary-search-tree.json) | 3 methods — Brute Force, Depth First Search, Breadth First Search |
| [public/neetcode/walls-and-gates.json](../../public/neetcode/walls-and-gates.json) | 3 methods — Brute Force (Backtracking) (May Exceed Time Limit), Breadth First Search, Multi Source BFS |
| [public/neetcode/word-break.json](../../public/neetcode/word-break.json) | 6 methods — Recursion, Recursion (Hash Set), Dynamic Programming (Top-Down), Dynamic Programming (Hash Set), Dynamic Programming (Bottom-Up), Dynamic Programming (Trie) |
| [public/neetcode/word-ladder.json](../../public/neetcode/word-ladder.json) | 4 methods — Breadth First Search - I, Breadth First Search - II, Breadth First Search - III, Meet In The Middle (BFS) |
| [public/neetcode/word-search-ii.json](../../public/neetcode/word-search-ii.json) | 3 methods — Backtracking, Backtracking (Trie + Hash Set), Backtracking (Trie) |
| [public/neetcode/word-search.json](../../public/neetcode/word-search.json) | 3 methods — Backtracking (Hash Set), Backtracking (Visited Array), Backtracking (Optimal) |
| [public/solutions/01-matrix.json](../../public/solutions/01-matrix.json) | 1 methods — BFS |
| [public/solutions/132-pattern.json](../../public/solutions/132-pattern.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/24-game.json](../../public/solutions/24-game.json) | 1 methods — DFS |
| [public/solutions/3sum-closest.json](../../public/solutions/3sum-closest.json) | 1 methods — Sorting + Two Pointers |
| [public/solutions/3sum-with-multiplicity.json](../../public/solutions/3sum-with-multiplicity.json) | 1 methods — Counting + Enumeration |
| [public/solutions/3sum.json](../../public/solutions/3sum.json) | 1 methods — Sort + Two Pointers |
| [public/solutions/4sum.json](../../public/solutions/4sum.json) | 1 methods — Sorting + Double Pointers |
| [public/solutions/accounts-merge.json](../../public/solutions/accounts-merge.json) | 1 methods — Union-Find + Hash Table |
| [public/solutions/add-two-numbers-ii.json](../../public/solutions/add-two-numbers-ii.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/add-two-numbers.json](../../public/solutions/add-two-numbers.json) | 1 methods — Simulation |
| [public/solutions/additive-number.json](../../public/solutions/additive-number.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/advantage-shuffle.json](../../public/solutions/advantage-shuffle.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/all-ancestors-of-a-node-in-a-directed-acyclic-graph.json](../../public/solutions/all-ancestors-of-a-node-in-a-directed-acyclic-graph.json) | 1 methods — BFS |
| [public/solutions/all-nodes-distance-k-in-binary-tree.json](../../public/solutions/all-nodes-distance-k-in-binary-tree.json) | 1 methods — DFS + Hash Table |
| [public/solutions/all-paths-from-source-to-target.json](../../public/solutions/all-paths-from-source-to-target.json) | 1 methods — BFS |
| [public/solutions/ambiguous-coordinates.json](../../public/solutions/ambiguous-coordinates.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/append-characters-to-string-to-make-subsequence.json](../../public/solutions/append-characters-to-string-to-make-subsequence.json) | 1 methods — Two Pointers |
| [public/solutions/arranging-coins.json](../../public/solutions/arranging-coins.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/array-of-doubled-pairs.json](../../public/solutions/array-of-doubled-pairs.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/array-partition.json](../../public/solutions/array-partition.json) | 1 methods — Sorting |
| [public/solutions/as-far-from-land-as-possible.json](../../public/solutions/as-far-from-land-as-possible.json) | 1 methods — BFS |
| [public/solutions/assign-cookies.json](../../public/solutions/assign-cookies.json) | 1 methods — Sorting + Two Pointers |
| [public/solutions/asteroid-collision.json](../../public/solutions/asteroid-collision.json) | 1 methods — Stack |
| [public/solutions/average-of-levels-in-binary-tree.json](../../public/solutions/average-of-levels-in-binary-tree.json) | 2 methods — BFS, DFS |
| [public/solutions/bag-of-tokens.json](../../public/solutions/bag-of-tokens.json) | 1 methods — Greedy + Sorting + Two Pointers |
| [public/solutions/balanced-binary-tree.json](../../public/solutions/balanced-binary-tree.json) | 1 methods — Bottom-Up Recursion |
| [public/solutions/baseball-game.json](../../public/solutions/baseball-game.json) | 1 methods — Stack + Simulation |
| [public/solutions/basic-calculator-ii.json](../../public/solutions/basic-calculator-ii.json) | 1 methods — Stack |
| [public/solutions/basic-calculator.json](../../public/solutions/basic-calculator.json) | 1 methods — Stack |
| [public/solutions/beautiful-arrangement.json](../../public/solutions/beautiful-arrangement.json) | 1 methods — Backtracking |
| [public/solutions/best-time-to-buy-and-sell-stock-ii.json](../../public/solutions/best-time-to-buy-and-sell-stock-ii.json) | 3 methods — Greedy Algorithm, Dynamic Programming, Dynamic Programming (Space Optimization) |
| [public/solutions/best-time-to-buy-and-sell-stock-iii.json](../../public/solutions/best-time-to-buy-and-sell-stock-iii.json) | 1 methods — Dynamic Programming |
| [public/solutions/best-time-to-buy-and-sell-stock-iv.json](../../public/solutions/best-time-to-buy-and-sell-stock-iv.json) | 3 methods — Memoization Search, Dynamic Programming, Dynamic Programming (Space Optimization) |
| [public/solutions/best-time-to-buy-and-sell-stock-with-cooldown.json](../../public/solutions/best-time-to-buy-and-sell-stock-with-cooldown.json) | 4 methods — Memoization Search, Dynamic Programming, Dynamic Programming (Space Optimization), Dynamic Programming |
| [public/solutions/best-time-to-buy-and-sell-stock-with-transaction-fee.json](../../public/solutions/best-time-to-buy-and-sell-stock-with-transaction-fee.json) | 4 methods — Memoization, Dynamic Programming, Dynamic Programming (Space Optimization), Dynamic Programming |
| [public/solutions/binary-search-tree-iterator.json](../../public/solutions/binary-search-tree-iterator.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/binary-search.json](../../public/solutions/binary-search.json) | 1 methods — Binary Search |
| [public/solutions/binary-subarrays-with-sum.json](../../public/solutions/binary-subarrays-with-sum.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/binary-tree-cameras.json](../../public/solutions/binary-tree-cameras.json) | 2 methods — Dynamic Programming (Tree DP), Tree DP on an Explicit Stack |
| [public/solutions/binary-tree-inorder-traversal.json](../../public/solutions/binary-tree-inorder-traversal.json) | 3 methods — Recursive Traversal, Stack Implementation for Non-recursive Traversal, Morris Implementation for In-order Traversal |
| [public/solutions/binary-tree-level-order-traversal-ii.json](../../public/solutions/binary-tree-level-order-traversal-ii.json) | 1 methods — BFS |
| [public/solutions/binary-tree-level-order-traversal.json](../../public/solutions/binary-tree-level-order-traversal.json) | 1 methods — BFS |
| [public/solutions/binary-tree-maximum-path-sum.json](../../public/solutions/binary-tree-maximum-path-sum.json) | 1 methods — Recursion |
| [public/solutions/binary-tree-paths.json](../../public/solutions/binary-tree-paths.json) | 1 methods — DFS |
| [public/solutions/binary-tree-preorder-traversal.json](../../public/solutions/binary-tree-preorder-traversal.json) | 3 methods — Recursive Traversal, Stack Implementation for Non-Recursive Traversal, Morris Preorder Traversal |
| [public/solutions/binary-tree-pruning.json](../../public/solutions/binary-tree-pruning.json) | 1 methods — Recursion |
| [public/solutions/binary-tree-right-side-view.json](../../public/solutions/binary-tree-right-side-view.json) | 2 methods — BFS, DFS |
| [public/solutions/binary-tree-tilt.json](../../public/solutions/binary-tree-tilt.json) | 1 methods — Recursion |
| [public/solutions/binary-tree-zigzag-level-order-traversal.json](../../public/solutions/binary-tree-zigzag-level-order-traversal.json) | 1 methods — BFS |
| [public/solutions/binary-watch.json](../../public/solutions/binary-watch.json) | 2 methods — Enumerate Combinations, Binary Enumeration |
| [public/solutions/bitwise-ors-of-subarrays.json](../../public/solutions/bitwise-ors-of-subarrays.json) | 1 methods — Hash Table |
| [public/solutions/boats-to-save-people.json](../../public/solutions/boats-to-save-people.json) | 1 methods — Greedy + Two Pointers |
| [public/solutions/break-a-palindrome.json](../../public/solutions/break-a-palindrome.json) | 1 methods — Greedy |
| [public/solutions/broken-calculator.json](../../public/solutions/broken-calculator.json) | 1 methods — Reverse Calculation |
| [public/solutions/build-a-matrix-with-conditions.json](../../public/solutions/build-a-matrix-with-conditions.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/build-an-array-with-stack-operations.json](../../public/solutions/build-an-array-with-stack-operations.json) | 1 methods — Simulation |
| [public/solutions/burst-balloons.json](../../public/solutions/burst-balloons.json) | 1 methods — Dynamic Programming |
| [public/solutions/bus-routes.json](../../public/solutions/bus-routes.json) | 1 methods — BFS |
| [public/solutions/camelcase-matching.json](../../public/solutions/camelcase-matching.json) | 1 methods — Two Pointers |
| [public/solutions/can-place-flowers.json](../../public/solutions/can-place-flowers.json) | 1 methods — Greedy |
| [public/solutions/candy.json](../../public/solutions/candy.json) | 1 methods — Two traversals |
| [public/solutions/capacity-to-ship-packages-within-d-days.json](../../public/solutions/capacity-to-ship-packages-within-d-days.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/car-fleet.json](../../public/solutions/car-fleet.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/car-pooling.json](../../public/solutions/car-pooling.json) | 1 methods — Difference Array |
| [public/solutions/cheapest-flights-within-k-stops.json](../../public/solutions/cheapest-flights-within-k-stops.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/check-if-n-and-its-double-exist.json](../../public/solutions/check-if-n-and-its-double-exist.json) | 1 methods — Hash Table |
| [public/solutions/check-if-word-is-valid-after-substitutions.json](../../public/solutions/check-if-word-is-valid-after-substitutions.json) | 1 methods — Stack |
| [public/solutions/checking-existence-of-edge-length-limited-paths.json](../../public/solutions/checking-existence-of-edge-length-limited-paths.json) | 1 methods — Offline Queries + Union-Find |
| [public/solutions/cherry-pickup.json](../../public/solutions/cherry-pickup.json) | 1 methods — Dynamic Programming |
| [public/solutions/climbing-stairs.json](../../public/solutions/climbing-stairs.json) | 2 methods — Recursion, Matrix Quick Power to Accelerate Recursion |
| [public/solutions/clone-graph.json](../../public/solutions/clone-graph.json) | 1 methods — Hash Table + DFS |
| [public/solutions/closest-dessert-cost.json](../../public/solutions/closest-dessert-cost.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/clumsy-factorial.json](../../public/solutions/clumsy-factorial.json) | 1 methods — Stack + Simulation |
| [public/solutions/coin-change-ii.json](../../public/solutions/coin-change-ii.json) | 2 methods — Dynamic Programming (Complete Knapsack), Optimized Dynamic Programming |
| [public/solutions/coin-change.json](../../public/solutions/coin-change.json) | 2 methods — Dynamic Programming (Complete Knapsack), Optimized Dynamic Programming |
| [public/solutions/combination-sum-ii.json](../../public/solutions/combination-sum-ii.json) | 2 methods — Sorting + Pruning + Backtracking, Sorting + Pruning + Backtracking(Another Form) |
| [public/solutions/combination-sum-iii.json](../../public/solutions/combination-sum-iii.json) | 2 methods — Pruning + Backtracking (Two Approaches), Binary Enumeration |
| [public/solutions/combination-sum-iv.json](../../public/solutions/combination-sum-iv.json) | 1 methods — Dynamic Programming |
| [public/solutions/combination-sum.json](../../public/solutions/combination-sum.json) | 2 methods — Sorting + Pruning + Backtracking, Sorting + Pruning + Backtracking(Another Form) |
| [public/solutions/combinations.json](../../public/solutions/combinations.json) | 2 methods — Backtracking (Two Ways), <!-- thinking:start --> |
| [public/solutions/compare-strings-by-frequency-of-the-smallest-character.json](../../public/solutions/compare-strings-by-frequency-of-the-smallest-character.json) | 1 methods — Sorting + Binary Search |
| [public/solutions/consecutive-characters.json](../../public/solutions/consecutive-characters.json) | 1 methods — Traversal and Counting |
| [public/solutions/constrained-subsequence-sum.json](../../public/solutions/constrained-subsequence-sum.json) | 1 methods — Dynamic Programming + Monotonic Queue |
| [public/solutions/construct-binary-tree-from-inorder-and-postorder-traversal.json](../../public/solutions/construct-binary-tree-from-inorder-and-postorder-traversal.json) | 1 methods — Hash Table + Recursion |
| [public/solutions/construct-binary-tree-from-preorder-and-inorder-traversal.json](../../public/solutions/construct-binary-tree-from-preorder-and-inorder-traversal.json) | 2 methods — Hash Table + Recursion, Hash Table + Recursion (Duplicate Values) |
| [public/solutions/construct-binary-tree-from-preorder-and-postorder-traversal.json](../../public/solutions/construct-binary-tree-from-preorder-and-postorder-traversal.json) | 2 methods — Recursion, Another Recursive Approach |
| [public/solutions/construct-k-palindrome-strings.json](../../public/solutions/construct-k-palindrome-strings.json) | 1 methods — Counting |
| [public/solutions/construct-smallest-number-from-di-string.json](../../public/solutions/construct-smallest-number-from-di-string.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/construct-string-from-binary-tree.json](../../public/solutions/construct-string-from-binary-tree.json) | 2 methods — <!-- thinking:start -->, Explicit-Stack Preorder |
| [public/solutions/construct-string-with-repeat-limit.json](../../public/solutions/construct-string-with-repeat-limit.json) | 1 methods — Greedy Algorithm |
| [public/solutions/construct-target-array-with-multiple-sums.json](../../public/solutions/construct-target-array-with-multiple-sums.json) | 1 methods — Reverse Construction + Priority Queue (Max Heap) |
| [public/solutions/construct-the-lexicographically-largest-valid-sequence.json](../../public/solutions/construct-the-lexicographically-largest-valid-sequence.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/container-with-most-water.json](../../public/solutions/container-with-most-water.json) | 1 methods — Two Pointers |
| [public/solutions/contains-duplicate-ii.json](../../public/solutions/contains-duplicate-ii.json) | 1 methods — Hash Table |
| [public/solutions/contains-duplicate.json](../../public/solutions/contains-duplicate.json) | 2 methods — Sorting, Hash Table |
| [public/solutions/contiguous-array.json](../../public/solutions/contiguous-array.json) | 1 methods — Prefix Sum + Hash Table |
| [public/solutions/continuous-subarray-sum.json](../../public/solutions/continuous-subarray-sum.json) | 1 methods — Prefix Sum + Hash Table |
| [public/solutions/convert-binary-number-in-a-linked-list-to-integer.json](../../public/solutions/convert-binary-number-in-a-linked-list-to-integer.json) | 1 methods — Traverse the Linked List |
| [public/solutions/convert-sorted-array-to-binary-search-tree.json](../../public/solutions/convert-sorted-array-to-binary-search-tree.json) | 1 methods — Binary Search + Recursion |
| [public/solutions/copy-list-with-random-pointer.json](../../public/solutions/copy-list-with-random-pointer.json) | 2 methods — Hash Table, Simulation (Space Optimization) |
| [public/solutions/corporate-flight-bookings.json](../../public/solutions/corporate-flight-bookings.json) | 2 methods — Difference Array, Binary Indexed Tree + Difference Idea |
| [public/solutions/count-and-say.json](../../public/solutions/count-and-say.json) | 1 methods — Simulation |
| [public/solutions/count-complete-subarrays-in-an-array.json](../../public/solutions/count-complete-subarrays-in-an-array.json) | 2 methods — Hash Table + Enumeration, Hash Table + Two Pointers |
| [public/solutions/count-good-nodes-in-binary-tree.json](../../public/solutions/count-good-nodes-in-binary-tree.json) | 2 methods — <!-- thinking:start -->, Explicit Stack |
| [public/solutions/count-negative-numbers-in-a-sorted-matrix.json](../../public/solutions/count-negative-numbers-in-a-sorted-matrix.json) | 1 methods — Traverse from the Bottom-Left Corner |
| [public/solutions/count-number-of-homogenous-substrings.json](../../public/solutions/count-number-of-homogenous-substrings.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/count-number-of-maximum-bitwise-or-subsets.json](../../public/solutions/count-number-of-maximum-bitwise-or-subsets.json) | 2 methods — DFS, Binary Enumeration |
| [public/solutions/count-number-of-nice-subarrays.json](../../public/solutions/count-number-of-nice-subarrays.json) | 1 methods — Prefix Sum + Array or Hash Table |
| [public/solutions/count-number-of-possible-root-nodes.json](../../public/solutions/count-number-of-possible-root-nodes.json) | 2 methods — Tree DP (change root), Re-rooting DP + Explicit Stack |
| [public/solutions/count-of-smaller-numbers-after-self.json](../../public/solutions/count-of-smaller-numbers-after-self.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/count-pairs-whose-sum-is-less-than-target.json](../../public/solutions/count-pairs-whose-sum-is-less-than-target.json) | 1 methods — Sorting + Binary Search |
| [public/solutions/count-pairs-with-xor-in-a-range.json](../../public/solutions/count-pairs-with-xor-in-a-range.json) | 1 methods — 0-1 Trie |
| [public/solutions/count-square-submatrices-with-all-ones.json](../../public/solutions/count-square-submatrices-with-all-ones.json) | 1 methods — Dynamic Programming |
| [public/solutions/count-sub-islands.json](../../public/solutions/count-sub-islands.json) | 2 methods — DFS, Explicit Stack |
| [public/solutions/count-subarrays-where-max-element-appears-at-least-k-times.json](../../public/solutions/count-subarrays-where-max-element-appears-at-least-k-times.json) | 1 methods — Two Pointers |
| [public/solutions/count-subarrays-with-fixed-bounds.json](../../public/solutions/count-subarrays-with-fixed-bounds.json) | 1 methods — Enumerate the Right Endpoint |
| [public/solutions/count-subarrays-with-score-less-than-k.json](../../public/solutions/count-subarrays-with-score-less-than-k.json) | 2 methods — Prefix Sum + Binary Search, Two Pointers |
| [public/solutions/count-the-number-of-complete-components.json](../../public/solutions/count-the-number-of-complete-components.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/count-the-number-of-fair-pairs.json](../../public/solutions/count-the-number-of-fair-pairs.json) | 1 methods — Sorting + Binary Search |
| [public/solutions/count-the-number-of-good-subarrays.json](../../public/solutions/count-the-number-of-good-subarrays.json) | 1 methods — Hash Table + Two Pointers |
| [public/solutions/count-triplets-that-can-form-two-arrays-of-equal-xor.json](../../public/solutions/count-triplets-that-can-form-two-arrays-of-equal-xor.json) | 1 methods — Enumeration |
| [public/solutions/count-unreachable-pairs-of-nodes-in-an-undirected-graph.json](../../public/solutions/count-unreachable-pairs-of-nodes-in-an-undirected-graph.json) | 2 methods — DFS, Explicit Stack |
| [public/solutions/counting-bits.json](../../public/solutions/counting-bits.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/couples-holding-hands.json](../../public/solutions/couples-holding-hands.json) | 1 methods — Union-Find |
| [public/solutions/course-schedule-ii.json](../../public/solutions/course-schedule-ii.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/course-schedule-iii.json](../../public/solutions/course-schedule-iii.json) | 1 methods — Greedy + Priority Queue (Max-Heap) |
| [public/solutions/course-schedule-iv.json](../../public/solutions/course-schedule-iv.json) | 2 methods — Floyd's Algorithm, Topological Sorting |
| [public/solutions/course-schedule.json](../../public/solutions/course-schedule.json) | 1 methods — Topological Sorting |
| [public/solutions/cousins-in-binary-tree.json](../../public/solutions/cousins-in-binary-tree.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/cracking-the-safe.json](../../public/solutions/cracking-the-safe.json) | 1 methods — Eulerian Circuit |
| [public/solutions/create-sorted-array-through-instructions.json](../../public/solutions/create-sorted-array-through-instructions.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/critical-connections-in-a-network.json](../../public/solutions/critical-connections-in-a-network.json) | 1 methods — Tarjan Algorithm |
| [public/solutions/daily-temperatures.json](../../public/solutions/daily-temperatures.json) | 1 methods — Monotonic Stack |
| [public/solutions/decode-string.json](../../public/solutions/decode-string.json) | 1 methods — Reference approach |
| [public/solutions/decode-ways.json](../../public/solutions/decode-ways.json) | 2 methods — Dynamic Programming, Optimized Dynamic Programming |
| [public/solutions/decode-xored-permutation.json](../../public/solutions/decode-xored-permutation.json) | 1 methods — Bitwise Operation |
| [public/solutions/deepest-leaves-sum.json](../../public/solutions/deepest-leaves-sum.json) | 2 methods — BFS, DFS |
| [public/solutions/defuse-the-bomb.json](../../public/solutions/defuse-the-bomb.json) | 2 methods — Simulation, Prefix Sum |
| [public/solutions/delete-and-earn.json](../../public/solutions/delete-and-earn.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/delete-node-in-a-bst.json](../../public/solutions/delete-node-in-a-bst.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/delete-node-in-a-linked-list.json](../../public/solutions/delete-node-in-a-linked-list.json) | 1 methods — Node assignment |
| [public/solutions/delete-operation-for-two-strings.json](../../public/solutions/delete-operation-for-two-strings.json) | 1 methods — Dynamic Programming |
| [public/solutions/delete-the-middle-node-of-a-linked-list.json](../../public/solutions/delete-the-middle-node-of-a-linked-list.json) | 1 methods — Fast and Slow Pointers |
| [public/solutions/design-a-food-rating-system.json](../../public/solutions/design-a-food-rating-system.json) | 1 methods — Hash Table + Ordered Set |
| [public/solutions/design-a-stack-with-increment-operation.json](../../public/solutions/design-a-stack-with-increment-operation.json) | 1 methods — Array Simulation |
| [public/solutions/design-a-text-editor.json](../../public/solutions/design-a-text-editor.json) | 1 methods — Left and Right Stacks |
| [public/solutions/design-add-and-search-words-data-structure.json](../../public/solutions/design-add-and-search-words-data-structure.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/design-browser-history.json](../../public/solutions/design-browser-history.json) | 1 methods — Two Stacks |
| [public/solutions/design-circular-deque.json](../../public/solutions/design-circular-deque.json) | 1 methods — Array |
| [public/solutions/design-circular-queue.json](../../public/solutions/design-circular-queue.json) | 1 methods — Array Simulation |
| [public/solutions/design-front-middle-back-queue.json](../../public/solutions/design-front-middle-back-queue.json) | 1 methods — Two Deques |
| [public/solutions/design-graph-with-shortest-path-calculator.json](../../public/solutions/design-graph-with-shortest-path-calculator.json) | 1 methods — Dijkstra's Algorithm |
| [public/solutions/design-linked-list.json](../../public/solutions/design-linked-list.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/design-skiplist.json](../../public/solutions/design-skiplist.json) | 1 methods — Data Structure |
| [public/solutions/detect-cycles-in-2d-grid.json](../../public/solutions/detect-cycles-in-2d-grid.json) | 2 methods — BFS, DFS |
| [public/solutions/determine-if-two-strings-are-close.json](../../public/solutions/determine-if-two-strings-are-close.json) | 1 methods — Counting + Sorting |
| [public/solutions/detonate-the-maximum-bombs.json](../../public/solutions/detonate-the-maximum-bombs.json) | 1 methods — BFS |
| [public/solutions/diameter-of-binary-tree.json](../../public/solutions/diameter-of-binary-tree.json) | 1 methods — Enumeration + DFS |
| [public/solutions/distant-barcodes.json](../../public/solutions/distant-barcodes.json) | 1 methods — Counting + Sorting |
| [public/solutions/distinct-subsequences-ii.json](../../public/solutions/distinct-subsequences-ii.json) | 2 methods — Dynamic Programming, Optimized Dynamic Programming |
| [public/solutions/distinct-subsequences.json](../../public/solutions/distinct-subsequences.json) | 2 methods — Dynamic Programming, Optimized Dynamic Programming |
| [public/solutions/distribute-coins-in-binary-tree.json](../../public/solutions/distribute-coins-in-binary-tree.json) | 1 methods — DFS |
| [public/solutions/divide-array-in-sets-of-k-consecutive-numbers.json](../../public/solutions/divide-array-in-sets-of-k-consecutive-numbers.json) | 2 methods — Hash Table + Sorting, Ordered Set |
| [public/solutions/divide-intervals-into-minimum-number-of-groups.json](../../public/solutions/divide-intervals-into-minimum-number-of-groups.json) | 1 methods — Greedy + Priority Queue (Min Heap) |
| [public/solutions/divide-nodes-into-the-maximum-number-of-groups.json](../../public/solutions/divide-nodes-into-the-maximum-number-of-groups.json) | 1 methods — BFS + Enumeration |
| [public/solutions/divide-players-into-teams-of-equal-skill.json](../../public/solutions/divide-players-into-teams-of-equal-skill.json) | 2 methods — Sorting, Counting |
| [public/solutions/domino-and-tromino-tiling.json](../../public/solutions/domino-and-tromino-tiling.json) | 1 methods — Dynamic Programming |
| [public/solutions/dota2-senate.json](../../public/solutions/dota2-senate.json) | 1 methods — Queue + Simulation |
| [public/solutions/double-a-number-represented-as-a-linked-list.json](../../public/solutions/double-a-number-represented-as-a-linked-list.json) | 1 methods — Reverse Linked List + Simulation |
| [public/solutions/dungeon-game.json](../../public/solutions/dungeon-game.json) | 1 methods — Dynamic Programming |
| [public/solutions/earliest-possible-day-of-full-bloom.json](../../public/solutions/earliest-possible-day-of-full-bloom.json) | 1 methods — Greedy + Sorting |
| [public/solutions/edit-distance.json](../../public/solutions/edit-distance.json) | 1 methods — Dynamic Programming |
| [public/solutions/employee-importance.json](../../public/solutions/employee-importance.json) | 1 methods — Hash Table + DFS |
| [public/solutions/escape-the-spreading-fire.json](../../public/solutions/escape-the-spreading-fire.json) | 1 methods — Binary Search + BFS |
| [public/solutions/evaluate-division.json](../../public/solutions/evaluate-division.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/evaluate-reverse-polish-notation.json](../../public/solutions/evaluate-reverse-polish-notation.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/exclusive-time-of-functions.json](../../public/solutions/exclusive-time-of-functions.json) | 1 methods — Stack + Simulation |
| [public/solutions/expression-add-operators.json](../../public/solutions/expression-add-operators.json) | 1 methods — Reference approach |
| [public/solutions/expressive-words.json](../../public/solutions/expressive-words.json) | 1 methods — Traversal Counting + Two Pointers |
| [public/solutions/fair-distribution-of-cookies.json](../../public/solutions/fair-distribution-of-cookies.json) | 1 methods — Backtracking + Pruning |
| [public/solutions/fibonacci-number.json](../../public/solutions/fibonacci-number.json) | 2 methods — Recurrence, Matrix Exponentiation |
| [public/solutions/final-prices-with-a-special-discount-in-a-shop.json](../../public/solutions/final-prices-with-a-special-discount-in-a-shop.json) | 1 methods — Monotonic Stack |
| [public/solutions/find-a-peak-element-ii.json](../../public/solutions/find-a-peak-element-ii.json) | 1 methods — Binary Search |
| [public/solutions/find-a-value-of-a-mysterious-function-closest-to-target.json](../../public/solutions/find-a-value-of-a-mysterious-function-closest-to-target.json) | 1 methods — Hash Table + Enumeration |
| [public/solutions/find-all-anagrams-in-a-string.json](../../public/solutions/find-all-anagrams-in-a-string.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/find-all-duplicates-in-an-array.json](../../public/solutions/find-all-duplicates-in-an-array.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/find-all-numbers-disappeared-in-an-array.json](../../public/solutions/find-all-numbers-disappeared-in-an-array.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/find-all-possible-recipes-from-given-supplies.json](../../public/solutions/find-all-possible-recipes-from-given-supplies.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/find-bottom-left-tree-value.json](../../public/solutions/find-bottom-left-tree-value.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree.json](../../public/solutions/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/find-duplicate-subtrees.json](../../public/solutions/find-duplicate-subtrees.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/find-eventual-safe-states.json](../../public/solutions/find-eventual-safe-states.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/find-first-and-last-position-of-element-in-sorted-array.json](../../public/solutions/find-first-and-last-position-of-element-in-sorted-array.json) | 1 methods — Binary Search |
| [public/solutions/find-if-path-exists-in-graph.json](../../public/solutions/find-if-path-exists-in-graph.json) | 4 methods — DFS, BFS, Union-Find, Explicit Stack |
| [public/solutions/find-in-mountain-array.json](../../public/solutions/find-in-mountain-array.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/find-k-closest-elements.json](../../public/solutions/find-k-closest-elements.json) | 3 methods — Sort, Two Pointers, Binary Search |
| [public/solutions/find-k-pairs-with-smallest-sums.json](../../public/solutions/find-k-pairs-with-smallest-sums.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/find-k-th-smallest-pair-distance.json](../../public/solutions/find-k-th-smallest-pair-distance.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/find-kth-largest-xor-coordinate-value.json](../../public/solutions/find-kth-largest-xor-coordinate-value.json) | 1 methods — Two-dimensional Prefix XOR + Sorting or Quick Selection |
| [public/solutions/find-largest-value-in-each-tree-row.json](../../public/solutions/find-largest-value-in-each-tree-row.json) | 2 methods — BFS, <!-- thinking:start --> |
| [public/solutions/find-median-from-data-stream.json](../../public/solutions/find-median-from-data-stream.json) | 1 methods — Min Heap and Max Heap (Priority Queue) |
| [public/solutions/find-minimum-in-rotated-sorted-array-ii.json](../../public/solutions/find-minimum-in-rotated-sorted-array-ii.json) | 1 methods — Binary Search |
| [public/solutions/find-minimum-in-rotated-sorted-array.json](../../public/solutions/find-minimum-in-rotated-sorted-array.json) | 1 methods — Binary Search |
| [public/solutions/find-minimum-time-to-finish-all-jobs.json](../../public/solutions/find-minimum-time-to-finish-all-jobs.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/find-mode-in-binary-search-tree.json](../../public/solutions/find-mode-in-binary-search-tree.json) | 2 methods — <!-- thinking:start -->, Explicit-Stack Inorder |
| [public/solutions/find-numbers-with-even-number-of-digits.json](../../public/solutions/find-numbers-with-even-number-of-digits.json) | 1 methods — Simulation |
| [public/solutions/find-peak-element.json](../../public/solutions/find-peak-element.json) | 1 methods — Binary Search |
| [public/solutions/find-pivot-index.json](../../public/solutions/find-pivot-index.json) | 1 methods — Prefix Sum |
| [public/solutions/find-right-interval.json](../../public/solutions/find-right-interval.json) | 1 methods — Sorting + Binary Search |
| [public/solutions/find-servers-that-handled-most-number-of-requests.json](../../public/solutions/find-servers-that-handled-most-number-of-requests.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/find-smallest-letter-greater-than-target.json](../../public/solutions/find-smallest-letter-greater-than-target.json) | 1 methods — Binary Search |
| [public/solutions/find-subsequence-of-length-k-with-the-largest-sum.json](../../public/solutions/find-subsequence-of-length-k-with-the-largest-sum.json) | 1 methods — Sorting |
| [public/solutions/find-substring-with-given-hash-value.json](../../public/solutions/find-substring-with-given-hash-value.json) | 1 methods — Sliding Window + Reverse Traversal |
| [public/solutions/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance.json](../../public/solutions/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/find-the-difference.json](../../public/solutions/find-the-difference.json) | 2 methods — Counting, Summation |
| [public/solutions/find-the-distance-value-between-two-arrays.json](../../public/solutions/find-the-distance-value-between-two-arrays.json) | 1 methods — Sorting + Binary Search |
| [public/solutions/find-the-index-of-the-first-occurrence-in-a-string.json](../../public/solutions/find-the-index-of-the-first-occurrence-in-a-string.json) | 3 methods — Traversal, Rabin-Karp String Matching Algorithm, KMP |
| [public/solutions/find-the-k-beauty-of-a-number.json](../../public/solutions/find-the-k-beauty-of-a-number.json) | 2 methods — Enumeration, Sliding Window |
| [public/solutions/find-the-k-sum-of-an-array.json](../../public/solutions/find-the-k-sum-of-an-array.json) | 1 methods — Priority Queue (Min-Heap) |
| [public/solutions/find-the-kth-largest-integer-in-the-array.json](../../public/solutions/find-the-kth-largest-integer-in-the-array.json) | 1 methods — Sorting or Quickselect |
| [public/solutions/find-the-kth-smallest-sum-of-a-matrix-with-sorted-rows.json](../../public/solutions/find-the-kth-smallest-sum-of-a-matrix-with-sorted-rows.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/find-the-longest-semi-repetitive-substring.json](../../public/solutions/find-the-longest-semi-repetitive-substring.json) | 2 methods — Two Pointers, Two Pointers (Optimization) |
| [public/solutions/find-the-longest-valid-obstacle-course-at-each-position.json](../../public/solutions/find-the-longest-valid-obstacle-course-at-each-position.json) | 1 methods — Binary Indexed Tree (Fenwick Tree) |
| [public/solutions/find-the-middle-index-in-array.json](../../public/solutions/find-the-middle-index-in-array.json) | 1 methods — Prefix Sum |
| [public/solutions/find-the-minimum-and-maximum-number-of-nodes-between-critical-points.json](../../public/solutions/find-the-minimum-and-maximum-number-of-nodes-between-critical-points.json) | 1 methods — Direct Traversal |
| [public/solutions/find-the-most-competitive-subsequence.json](../../public/solutions/find-the-most-competitive-subsequence.json) | 1 methods — Stack |
| [public/solutions/find-the-punishment-number-of-an-integer.json](../../public/solutions/find-the-punishment-number-of-an-integer.json) | 1 methods — Enumeration + DFS |
| [public/solutions/find-the-safest-path-in-a-grid.json](../../public/solutions/find-the-safest-path-in-a-grid.json) | 1 methods — BFS + Sorting + Union-Find |
| [public/solutions/find-the-shortest-superstring.json](../../public/solutions/find-the-shortest-superstring.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/find-the-smallest-divisor-given-a-threshold.json](../../public/solutions/find-the-smallest-divisor-given-a-threshold.json) | 1 methods — Binary Search |
| [public/solutions/find-the-winner-of-the-circular-game.json](../../public/solutions/find-the-winner-of-the-circular-game.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/finding-mk-average.json](../../public/solutions/finding-mk-average.json) | 2 methods — Ordered Set + Queue, Single Ordered Set + Sliding Window |
| [public/solutions/first-bad-version.json](../../public/solutions/first-bad-version.json) | 1 methods — Binary Search |
| [public/solutions/first-missing-positive.json](../../public/solutions/first-missing-positive.json) | 1 methods — In-place Swap |
| [public/solutions/flatten-a-multilevel-doubly-linked-list.json](../../public/solutions/flatten-a-multilevel-doubly-linked-list.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/flip-equivalent-binary-trees.json](../../public/solutions/flip-equivalent-binary-trees.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/flipping-an-image.json](../../public/solutions/flipping-an-image.json) | 1 methods — Two Pointers |
| [public/solutions/flood-fill.json](../../public/solutions/flood-fill.json) | 2 methods — DFS, BFS |
| [public/solutions/flower-planting-with-no-adjacent.json](../../public/solutions/flower-planting-with-no-adjacent.json) | 1 methods — Enumeration |
| [public/solutions/form-largest-integer-with-digits-that-add-up-to-target.json](../../public/solutions/form-largest-integer-with-digits-that-add-up-to-target.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/frequency-of-the-most-frequent-element.json](../../public/solutions/frequency-of-the-most-frequent-element.json) | 2 methods — Sorting + Prefix Sum + Binary Search, Sorting + Two Pointers |
| [public/solutions/fruit-into-baskets.json](../../public/solutions/fruit-into-baskets.json) | 2 methods — Hash Table + Sliding Window, Monotonic Variable-Length Sliding Window |
| [public/solutions/furthest-building-you-can-reach.json](../../public/solutions/furthest-building-you-can-reach.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/gas-station.json](../../public/solutions/gas-station.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/gcd-sort-of-an-array.json](../../public/solutions/gcd-sort-of-an-array.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/generate-parentheses.json](../../public/solutions/generate-parentheses.json) | 1 methods — DFS + Pruning |
| [public/solutions/get-equal-substrings-within-budget.json](../../public/solutions/get-equal-substrings-within-budget.json) | 3 methods — Prefix Sum + Binary Search, Two Pointers, Another Way of Using Two Pointers |
| [public/solutions/graph-connectivity-with-threshold.json](../../public/solutions/graph-connectivity-with-threshold.json) | 1 methods — Union-Find |
| [public/solutions/gray-code.json](../../public/solutions/gray-code.json) | 1 methods — Binary to Gray Code Conversion |
| [public/solutions/group-anagrams.json](../../public/solutions/group-anagrams.json) | 2 methods — Hash Table, Counting |
| [public/solutions/groups-of-strings.json](../../public/solutions/groups-of-strings.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/grumpy-bookstore-owner.json](../../public/solutions/grumpy-bookstore-owner.json) | 1 methods — Sliding Window |
| [public/solutions/guess-number-higher-or-lower-ii.json](../../public/solutions/guess-number-higher-or-lower-ii.json) | 1 methods — Dynamic Programming |
| [public/solutions/guess-number-higher-or-lower.json](../../public/solutions/guess-number-higher-or-lower.json) | 1 methods — Binary Search |
| [public/solutions/h-index-ii.json](../../public/solutions/h-index-ii.json) | 1 methods — Binary Search |
| [public/solutions/hamming-distance.json](../../public/solutions/hamming-distance.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/hand-of-straights.json](../../public/solutions/hand-of-straights.json) | 2 methods — Hash Table + Sorting, Ordered Set |
| [public/solutions/heaters.json](../../public/solutions/heaters.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/house-robber-ii.json](../../public/solutions/house-robber-ii.json) | 1 methods — Dynamic Programming |
| [public/solutions/house-robber-iii.json](../../public/solutions/house-robber-iii.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/house-robber.json](../../public/solutions/house-robber.json) | 3 methods — Memoization Search, Dynamic Programming, Dynamic Programming (Space Optimization) |
| [public/solutions/implement-queue-using-stacks.json](../../public/solutions/implement-queue-using-stacks.json) | 1 methods — Double Stack |
| [public/solutions/implement-stack-using-queues.json](../../public/solutions/implement-stack-using-queues.json) | 1 methods — Two Queues |
| [public/solutions/implement-trie-prefix-tree.json](../../public/solutions/implement-trie-prefix-tree.json) | 1 methods — Trie (Prefix Tree) |
| [public/solutions/increasing-triplet-subsequence.json](../../public/solutions/increasing-triplet-subsequence.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/increment-submatrices-by-one.json](../../public/solutions/increment-submatrices-by-one.json) | 1 methods — 2D Difference Array |
| [public/solutions/insert-greatest-common-divisors-in-linked-list.json](../../public/solutions/insert-greatest-common-divisors-in-linked-list.json) | 1 methods — Simulation |
| [public/solutions/insert-interval.json](../../public/solutions/insert-interval.json) | 2 methods — Sorting + Interval Merging, One-pass Traversal |
| [public/solutions/insert-into-a-binary-search-tree.json](../../public/solutions/insert-into-a-binary-search-tree.json) | 1 methods — Recursion |
| [public/solutions/insertion-sort-list.json](../../public/solutions/insertion-sort-list.json) | 1 methods — Reference approach |
| [public/solutions/integer-break.json](../../public/solutions/integer-break.json) | 2 methods — Dynamic Programming, Mathematics |
| [public/solutions/interleaving-string.json](../../public/solutions/interleaving-string.json) | 3 methods — Memoization Search, Dynamic Programming, Rolling Array Optimization |
| [public/solutions/intersection-of-two-linked-lists.json](../../public/solutions/intersection-of-two-linked-lists.json) | 1 methods — Two Pointers |
| [public/solutions/interval-list-intersections.json](../../public/solutions/interval-list-intersections.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/invert-binary-tree.json](../../public/solutions/invert-binary-tree.json) | 1 methods — Recursion |
| [public/solutions/ipo.json](../../public/solutions/ipo.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/is-graph-bipartite.json](../../public/solutions/is-graph-bipartite.json) | 2 methods — Coloring Method to Determine Bipartite Graph, Union-Find |
| [public/solutions/is-subsequence.json](../../public/solutions/is-subsequence.json) | 1 methods — Two Pointers |
| [public/solutions/island-perimeter.json](../../public/solutions/island-perimeter.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/jump-game-ii.json](../../public/solutions/jump-game-ii.json) | 1 methods — Greedy Algorithm |
| [public/solutions/jump-game-iv.json](../../public/solutions/jump-game-iv.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/jump-game-v.json](../../public/solutions/jump-game-v.json) | 3 methods — Memoized Search, Sorting + Dynamic Programming, Sorting + Dynamic Programming |
| [public/solutions/jump-game-vi.json](../../public/solutions/jump-game-vi.json) | 1 methods — Dynamic Programming + Monotonic Queue Optimization |
| [public/solutions/jump-game-vii.json](../../public/solutions/jump-game-vii.json) | 1 methods — Prefix Sum + Dynamic Programming |
| [public/solutions/jump-game.json](../../public/solutions/jump-game.json) | 1 methods — Greedy |
| [public/solutions/k-closest-points-to-origin.json](../../public/solutions/k-closest-points-to-origin.json) | 3 methods — Custom Sorting, Priority Queue (Max Heap), Binary Search |
| [public/solutions/k-diff-pairs-in-an-array.json](../../public/solutions/k-diff-pairs-in-an-array.json) | 1 methods — Hash Table |
| [public/solutions/k-radius-subarray-averages.json](../../public/solutions/k-radius-subarray-averages.json) | 1 methods — Sliding Window |
| [public/solutions/k-th-smallest-prime-fraction.json](../../public/solutions/k-th-smallest-prime-fraction.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/keys-and-rooms.json](../../public/solutions/keys-and-rooms.json) | 3 methods — Depth-First Search (DFS), BFS, Explicit Stack |
| [public/solutions/knight-dialer.json](../../public/solutions/knight-dialer.json) | 2 methods — Recurrence, Matrix Exponentiation to Accelerate Recurrence |
| [public/solutions/knight-probability-in-chessboard.json](../../public/solutions/knight-probability-in-chessboard.json) | 1 methods — Dynamic Programming |
| [public/solutions/koko-eating-bananas.json](../../public/solutions/koko-eating-bananas.json) | 1 methods — Binary Search |
| [public/solutions/kth-ancestor-of-a-tree-node.json](../../public/solutions/kth-ancestor-of-a-tree-node.json) | 1 methods — Dynamic Programming + Binary Lifting |
| [public/solutions/kth-largest-element-in-a-stream.json](../../public/solutions/kth-largest-element-in-a-stream.json) | 1 methods — Priority Queue (Min Heap) |
| [public/solutions/kth-largest-element-in-an-array.json](../../public/solutions/kth-largest-element-in-an-array.json) | 3 methods — Quick Select, Priority Queue (Min Heap), Counting Sort |
| [public/solutions/kth-missing-positive-number.json](../../public/solutions/kth-missing-positive-number.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/kth-smallest-element-in-a-bst.json](../../public/solutions/kth-smallest-element-in-a-bst.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/kth-smallest-element-in-a-sorted-matrix.json](../../public/solutions/kth-smallest-element-in-a-sorted-matrix.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/kth-smallest-number-in-multiplication-table.json](../../public/solutions/kth-smallest-number-in-multiplication-table.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/kth-smallest-product-of-two-sorted-arrays.json](../../public/solutions/kth-smallest-product-of-two-sorted-arrays.json) | 1 methods — Binary Search |
| [public/solutions/largest-color-value-in-a-directed-graph.json](../../public/solutions/largest-color-value-in-a-directed-graph.json) | 1 methods — Topological Sort + Dynamic Programming |
| [public/solutions/largest-component-size-by-common-factor.json](../../public/solutions/largest-component-size-by-common-factor.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/largest-divisible-subset.json](../../public/solutions/largest-divisible-subset.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/largest-number.json](../../public/solutions/largest-number.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/largest-perimeter-triangle.json](../../public/solutions/largest-perimeter-triangle.json) | 1 methods — Sorting + Greedy |
| [public/solutions/largest-rectangle-in-histogram.json](../../public/solutions/largest-rectangle-in-histogram.json) | 1 methods — Monotonic Stack |
| [public/solutions/largest-time-for-given-digits.json](../../public/solutions/largest-time-for-given-digits.json) | 1 methods — Brute Force (Permutations) |
| [public/solutions/largest-values-from-labels.json](../../public/solutions/largest-values-from-labels.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/last-day-where-you-can-still-cross.json](../../public/solutions/last-day-where-you-can-still-cross.json) | 2 methods — Binary Search + BFS, Union-Find |
| [public/solutions/last-stone-weight-ii.json](../../public/solutions/last-stone-weight-ii.json) | 2 methods — <!-- thinking:start -->, Optimized Dynamic Programming |
| [public/solutions/last-stone-weight.json](../../public/solutions/last-stone-weight.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/least-number-of-unique-integers-after-k-removals.json](../../public/solutions/least-number-of-unique-integers-after-k-removals.json) | 1 methods — Hash Table + Sorting |
| [public/solutions/left-and-right-sum-differences.json](../../public/solutions/left-and-right-sum-differences.json) | 1 methods — Prefix Sum |
| [public/solutions/lemonade-change.json](../../public/solutions/lemonade-change.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/length-of-longest-fibonacci-subsequence.json](../../public/solutions/length-of-longest-fibonacci-subsequence.json) | 1 methods — Dynamic Programming |
| [public/solutions/length-of-longest-subarray-with-at-most-k-frequency.json](../../public/solutions/length-of-longest-subarray-with-at-most-k-frequency.json) | 1 methods — Two Pointers |
| [public/solutions/length-of-the-longest-subsequence-that-sums-to-target.json](../../public/solutions/length-of-the-longest-subsequence-that-sums-to-target.json) | 2 methods — Dynamic Programming, Optimized Dynamic Programming |
| [public/solutions/letter-case-permutation.json](../../public/solutions/letter-case-permutation.json) | 2 methods — DFS, Binary Enumeration |
| [public/solutions/letter-combinations-of-a-phone-number.json](../../public/solutions/letter-combinations-of-a-phone-number.json) | 2 methods — Traversal, DFS |
| [public/solutions/letter-tile-possibilities.json](../../public/solutions/letter-tile-possibilities.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/lexicographically-smallest-equivalent-string.json](../../public/solutions/lexicographically-smallest-equivalent-string.json) | 1 methods — Union Find |
| [public/solutions/lexicographically-smallest-palindrome.json](../../public/solutions/lexicographically-smallest-palindrome.json) | 1 methods — Greedy + Two Pointers |
| [public/solutions/lfu-cache.json](../../public/solutions/lfu-cache.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/LICENSE.txt](../../public/solutions/LICENSE.txt) | Static resource or license |
| [public/solutions/linked-list-components.json](../../public/solutions/linked-list-components.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/linked-list-cycle-ii.json](../../public/solutions/linked-list-cycle-ii.json) | 1 methods — Two Pointers |
| [public/solutions/linked-list-cycle.json](../../public/solutions/linked-list-cycle.json) | 2 methods — Hash Table, Fast and Slow Pointers |
| [public/solutions/long-pressed-name.json](../../public/solutions/long-pressed-name.json) | 1 methods — Two Pointers |
| [public/solutions/longest-common-subsequence.json](../../public/solutions/longest-common-subsequence.json) | 1 methods — Dynamic Programming |
| [public/solutions/longest-consecutive-sequence.json](../../public/solutions/longest-consecutive-sequence.json) | 2 methods — Hash Table, Hash Table (Optimization) |
| [public/solutions/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit.json](../../public/solutions/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit.json) | 3 methods — Ordered Set + Sliding Window, Binary Search + Sliding Window, Sliding Window + Deque |
| [public/solutions/longest-cycle-in-a-graph.json](../../public/solutions/longest-cycle-in-a-graph.json) | 1 methods — Traverse Starting Points |
| [public/solutions/longest-duplicate-substring.json](../../public/solutions/longest-duplicate-substring.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/longest-happy-prefix.json](../../public/solutions/longest-happy-prefix.json) | 2 methods — String Hashing, KMP Algorithm |
| [public/solutions/longest-happy-string.json](../../public/solutions/longest-happy-string.json) | 1 methods — Greedy + Priority Queue |
| [public/solutions/longest-harmonious-subsequence.json](../../public/solutions/longest-harmonious-subsequence.json) | 1 methods — Hash Table |
| [public/solutions/longest-increasing-subsequence.json](../../public/solutions/longest-increasing-subsequence.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/longest-nice-subarray.json](../../public/solutions/longest-nice-subarray.json) | 1 methods — Two Pointers |
| [public/solutions/longest-palindrome.json](../../public/solutions/longest-palindrome.json) | 2 methods — Counting, Bit Manipulation + Counting |
| [public/solutions/longest-palindromic-subsequence.json](../../public/solutions/longest-palindromic-subsequence.json) | 1 methods — Dynamic Programming |
| [public/solutions/longest-palindromic-substring.json](../../public/solutions/longest-palindromic-substring.json) | 2 methods — Dynamic Programming, Enumerate Palindrome Midpoint |
| [public/solutions/longest-repeating-character-replacement.json](../../public/solutions/longest-repeating-character-replacement.json) | 1 methods — Two Pointers |
| [public/solutions/longest-subarray-of-1s-after-deleting-one-element.json](../../public/solutions/longest-subarray-of-1s-after-deleting-one-element.json) | 3 methods — Enumeration, Two Pointers, Two Pointers (Optimization) |
| [public/solutions/longest-subsequence-with-limited-sum.json](../../public/solutions/longest-subsequence-with-limited-sum.json) | 2 methods — Sorting + Prefix Sum + Binary Search, Sorting + Offline Query + Two Pointers |
| [public/solutions/longest-substring-without-repeating-characters.json](../../public/solutions/longest-substring-without-repeating-characters.json) | 1 methods — Sliding Window |
| [public/solutions/longest-univalue-path.json](../../public/solutions/longest-univalue-path.json) | 1 methods — DFS |
| [public/solutions/longest-valid-parentheses.json](../../public/solutions/longest-valid-parentheses.json) | 1 methods — Dynamic Programming |
| [public/solutions/longest-word-in-dictionary-through-deleting.json](../../public/solutions/longest-word-in-dictionary-through-deleting.json) | 1 methods — Subsequence Judgment |
| [public/solutions/longest-zigzag-path-in-a-binary-tree.json](../../public/solutions/longest-zigzag-path-in-a-binary-tree.json) | 2 methods — <!-- thinking:start -->, Explicit Stack |
| [public/solutions/loud-and-rich.json](../../public/solutions/loud-and-rich.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/lowest-common-ancestor-of-a-binary-search-tree.json](../../public/solutions/lowest-common-ancestor-of-a-binary-search-tree.json) | 2 methods — Iteration, Recursion |
| [public/solutions/lowest-common-ancestor-of-a-binary-tree.json](../../public/solutions/lowest-common-ancestor-of-a-binary-tree.json) | 1 methods — Recursion |
| [public/solutions/lowest-common-ancestor-of-deepest-leaves.json](../../public/solutions/lowest-common-ancestor-of-deepest-leaves.json) | 1 methods — DFS |
| [public/solutions/lru-cache.json](../../public/solutions/lru-cache.json) | 1 methods — Hash Table + Doubly Linked List |
| [public/solutions/magnetic-force-between-two-balls.json](../../public/solutions/magnetic-force-between-two-balls.json) | 1 methods — Binary Search |
| [public/solutions/make-string-a-subsequence-using-cyclic-increments.json](../../public/solutions/make-string-a-subsequence-using-cyclic-increments.json) | 1 methods — Two Pointers |
| [public/solutions/make-the-string-great.json](../../public/solutions/make-the-string-great.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/making-a-large-island.json](../../public/solutions/making-a-large-island.json) | 1 methods — DFS |
| [public/solutions/map-of-highest-peak.json](../../public/solutions/map-of-highest-peak.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/matchsticks-to-square.json](../../public/solutions/matchsticks-to-square.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/matrix-block-sum.json](../../public/solutions/matrix-block-sum.json) | 1 methods — Two-Dimensional Prefix Sum |
| [public/solutions/max-area-of-island.json](../../public/solutions/max-area-of-island.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/max-consecutive-ones-iii.json](../../public/solutions/max-consecutive-ones-iii.json) | 1 methods — Sliding Window |
| [public/solutions/max-increase-to-keep-city-skyline.json](../../public/solutions/max-increase-to-keep-city-skyline.json) | 1 methods — Greedy |
| [public/solutions/max-number-of-k-sum-pairs.json](../../public/solutions/max-number-of-k-sum-pairs.json) | 2 methods — Sorting, Hash Table |
| [public/solutions/max-stack.json](../../public/solutions/max-stack.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/max-value-of-equation.json](../../public/solutions/max-value-of-equation.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/maximal-score-after-applying-k-operations.json](../../public/solutions/maximal-score-after-applying-k-operations.json) | 1 methods — Priority Queue (Max Heap) |
| [public/solutions/maximal-square.json](../../public/solutions/maximal-square.json) | 1 methods — Dynamic Programming |
| [public/solutions/maximize-greatness-of-an-array.json](../../public/solutions/maximize-greatness-of-an-array.json) | 1 methods — Greedy |
| [public/solutions/maximize-sum-of-array-after-k-negations.json](../../public/solutions/maximize-sum-of-array-after-k-negations.json) | 1 methods — Greedy + Counting |
| [public/solutions/maximize-the-confusion-of-an-exam.json](../../public/solutions/maximize-the-confusion-of-an-exam.json) | 1 methods — Sliding Window |
| [public/solutions/maximum-69-number.json](../../public/solutions/maximum-69-number.json) | 1 methods — Greedy |
| [public/solutions/maximum-absolute-sum-of-any-subarray.json](../../public/solutions/maximum-absolute-sum-of-any-subarray.json) | 1 methods — Dynamic Programming |
| [public/solutions/maximum-average-pass-ratio.json](../../public/solutions/maximum-average-pass-ratio.json) | 1 methods — Priority Queue (Max-Heap of Increment) |
| [public/solutions/maximum-average-subarray-i.json](../../public/solutions/maximum-average-subarray-i.json) | 1 methods — Sliding Window |
| [public/solutions/maximum-candies-allocated-to-k-children.json](../../public/solutions/maximum-candies-allocated-to-k-children.json) | 1 methods — Binary Search |
| [public/solutions/maximum-candies-you-can-get-from-boxes.json](../../public/solutions/maximum-candies-you-can-get-from-boxes.json) | 1 methods — BFS + Hash Set |
| [public/solutions/maximum-compatibility-score-sum.json](../../public/solutions/maximum-compatibility-score-sum.json) | 1 methods — Preprocessing + Backtracking |
| [public/solutions/maximum-depth-of-binary-tree.json](../../public/solutions/maximum-depth-of-binary-tree.json) | 1 methods — Recursion |
| [public/solutions/maximum-difference-between-node-and-ancestor.json](../../public/solutions/maximum-difference-between-node-and-ancestor.json) | 1 methods — DFS |
| [public/solutions/maximum-employees-to-be-invited-to-a-meeting.json](../../public/solutions/maximum-employees-to-be-invited-to-a-meeting.json) | 1 methods — Maximum Cycle in Graph + Longest Chain |
| [public/solutions/maximum-erasure-value.json](../../public/solutions/maximum-erasure-value.json) | 2 methods — Array or Hash Table + Prefix Sum, Two Pointers (Sliding Window) |
| [public/solutions/maximum-frequency-stack.json](../../public/solutions/maximum-frequency-stack.json) | 2 methods — Hash Table + Priority Queue (Max Heap), Double Hash Tables |
| [public/solutions/maximum-length-of-a-concatenated-string-with-unique-characters.json](../../public/solutions/maximum-length-of-a-concatenated-string-with-unique-characters.json) | 1 methods — State Compression + Bit Manipulation |
| [public/solutions/maximum-length-of-pair-chain.json](../../public/solutions/maximum-length-of-pair-chain.json) | 1 methods — Sorting + Greedy |
| [public/solutions/maximum-length-of-repeated-subarray.json](../../public/solutions/maximum-length-of-repeated-subarray.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/maximum-level-sum-of-a-binary-tree.json](../../public/solutions/maximum-level-sum-of-a-binary-tree.json) | 2 methods — BFS, DFS |
| [public/solutions/maximum-matching-of-players-with-trainers.json](../../public/solutions/maximum-matching-of-players-with-trainers.json) | 2 methods — Greedy + Two Pointers, Greedy + Two Pointers (Iterate over Trainers) |
| [public/solutions/maximum-nesting-depth-of-the-parentheses.json](../../public/solutions/maximum-nesting-depth-of-the-parentheses.json) | 1 methods — Traversal |
| [public/solutions/maximum-number-of-achievable-transfer-requests.json](../../public/solutions/maximum-number-of-achievable-transfer-requests.json) | 1 methods — Binary Enumeration |
| [public/solutions/maximum-number-of-eaten-apples.json](../../public/solutions/maximum-number-of-eaten-apples.json) | 1 methods — Greedy + Priority Queue |
| [public/solutions/maximum-number-of-events-that-can-be-attended.json](../../public/solutions/maximum-number-of-events-that-can-be-attended.json) | 1 methods — Hash Table + Greedy + Priority Queue |
| [public/solutions/maximum-number-of-fish-in-a-grid.json](../../public/solutions/maximum-number-of-fish-in-a-grid.json) | 1 methods — DFS |
| [public/solutions/maximum-number-of-non-overlapping-subarrays-with-sum-equals-target.json](../../public/solutions/maximum-number-of-non-overlapping-subarrays-with-sum-equals-target.json) | 1 methods — Greedy + Prefix Sum + Hash Table |
| [public/solutions/maximum-number-of-non-overlapping-substrings.json](../../public/solutions/maximum-number-of-non-overlapping-substrings.json) | 1 methods — Greedy |
| [public/solutions/maximum-number-of-occurrences-of-a-substring.json](../../public/solutions/maximum-number-of-occurrences-of-a-substring.json) | 2 methods — Hash Table + Enumeration, Sliding Window + String Hashing |
| [public/solutions/maximum-number-of-removable-characters.json](../../public/solutions/maximum-number-of-removable-characters.json) | 1 methods — Binary Search |
| [public/solutions/maximum-number-of-vowels-in-a-substring-of-given-length.json](../../public/solutions/maximum-number-of-vowels-in-a-substring-of-given-length.json) | 1 methods — Sliding Window |
| [public/solutions/maximum-performance-of-a-team.json](../../public/solutions/maximum-performance-of-a-team.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/maximum-points-in-an-archery-competition.json](../../public/solutions/maximum-points-in-an-archery-competition.json) | 1 methods — Binary Enumeration |
| [public/solutions/maximum-points-you-can-obtain-from-cards.json](../../public/solutions/maximum-points-you-can-obtain-from-cards.json) | 1 methods — Sliding Window |
| [public/solutions/maximum-population-year.json](../../public/solutions/maximum-population-year.json) | 1 methods — Difference Array |
| [public/solutions/maximum-product-after-k-increments.json](../../public/solutions/maximum-product-after-k-increments.json) | 1 methods — Greedy + Priority Queue (Min-Heap) |
| [public/solutions/maximum-product-of-the-length-of-two-palindromic-substrings.json](../../public/solutions/maximum-product-of-the-length-of-two-palindromic-substrings.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/maximum-product-subarray.json](../../public/solutions/maximum-product-subarray.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/maximum-rows-covered-by-columns.json](../../public/solutions/maximum-rows-covered-by-columns.json) | 1 methods — Binary Enumeration |
| [public/solutions/maximum-score-from-removing-substrings.json](../../public/solutions/maximum-score-from-removing-substrings.json) | 1 methods — Greedy |
| [public/solutions/maximum-score-words-formed-by-letters.json](../../public/solutions/maximum-score-words-formed-by-letters.json) | 1 methods — Binary Enumeration |
| [public/solutions/maximum-students-taking-exam.json](../../public/solutions/maximum-students-taking-exam.json) | 1 methods — State Compression + Memoization Search |
| [public/solutions/maximum-subarray-min-product.json](../../public/solutions/maximum-subarray-min-product.json) | 1 methods — Monotonic Stack + Prefix Sum |
| [public/solutions/maximum-subarray.json](../../public/solutions/maximum-subarray.json) | 1 methods — Dynamic Programming |
| [public/solutions/maximum-subsequence-score.json](../../public/solutions/maximum-subsequence-score.json) | 1 methods — Sorting + Priority Queue (Min Heap) |
| [public/solutions/maximum-sum-circular-subarray.json](../../public/solutions/maximum-sum-circular-subarray.json) | 1 methods — Maintain Prefix Maximum |
| [public/solutions/maximum-sum-of-almost-unique-subarray.json](../../public/solutions/maximum-sum-of-almost-unique-subarray.json) | 1 methods — Sliding Window + Hash Table |
| [public/solutions/maximum-sum-of-distinct-subarrays-with-length-k.json](../../public/solutions/maximum-sum-of-distinct-subarrays-with-length-k.json) | 1 methods — Sliding Window + Hash Table |
| [public/solutions/maximum-swap.json](../../public/solutions/maximum-swap.json) | 1 methods — Greedy Algorithm |
| [public/solutions/maximum-tastiness-of-candy-basket.json](../../public/solutions/maximum-tastiness-of-candy-basket.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/maximum-twin-sum-of-a-linked-list.json](../../public/solutions/maximum-twin-sum-of-a-linked-list.json) | 2 methods — Simulation, <!-- thinking:start --> |
| [public/solutions/maximum-value-at-a-given-index-in-a-bounded-array.json](../../public/solutions/maximum-value-at-a-given-index-in-a-bounded-array.json) | 1 methods — Binary Search |
| [public/solutions/maximum-width-of-binary-tree.json](../../public/solutions/maximum-width-of-binary-tree.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/maximum-width-ramp.json](../../public/solutions/maximum-width-ramp.json) | 1 methods — Monotonic Stack |
| [public/solutions/maximum-xor-of-two-numbers-in-an-array.json](../../public/solutions/maximum-xor-of-two-numbers-in-an-array.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/maximum-xor-with-an-element-from-array.json](../../public/solutions/maximum-xor-with-an-element-from-array.json) | 1 methods — Offline Query + Binary Trie |
| [public/solutions/median-of-two-sorted-arrays.json](../../public/solutions/median-of-two-sorted-arrays.json) | 1 methods — Divide and Conquer |
| [public/solutions/meeting-rooms-iii.json](../../public/solutions/meeting-rooms-iii.json) | 1 methods — Priority Queue (Min-Heap) |
| [public/solutions/merge-in-between-linked-lists.json](../../public/solutions/merge-in-between-linked-lists.json) | 1 methods — Simulation |
| [public/solutions/merge-intervals.json](../../public/solutions/merge-intervals.json) | 2 methods — Sorting + One-pass Traversal, <!-- thinking:start --> |
| [public/solutions/merge-k-sorted-lists.json](../../public/solutions/merge-k-sorted-lists.json) | 1 methods — Priority Queue (Min Heap) |
| [public/solutions/merge-nodes-in-between-zeros.json](../../public/solutions/merge-nodes-in-between-zeros.json) | 1 methods — Simulation |
| [public/solutions/merge-sorted-array.json](../../public/solutions/merge-sorted-array.json) | 1 methods — Two Pointers |
| [public/solutions/merge-strings-alternately.json](../../public/solutions/merge-strings-alternately.json) | 1 methods — Direct Simulation |
| [public/solutions/merge-two-2d-arrays-by-summing-values.json](../../public/solutions/merge-two-2d-arrays-by-summing-values.json) | 1 methods — Counting + Enumeration |
| [public/solutions/merge-two-binary-trees.json](../../public/solutions/merge-two-binary-trees.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/merge-two-sorted-lists.json](../../public/solutions/merge-two-sorted-lists.json) | 2 methods — Recursion, Iteration |
| [public/solutions/mice-and-cheese.json](../../public/solutions/mice-and-cheese.json) | 2 methods — Greedy + Sort, <!-- thinking:start --> |
| [public/solutions/middle-of-the-linked-list.json](../../public/solutions/middle-of-the-linked-list.json) | 1 methods — Fast and Slow Pointers |
| [public/solutions/min-cost-climbing-stairs.json](../../public/solutions/min-cost-climbing-stairs.json) | 4 methods — Memoization Search, Dynamic Programming, Dynamic Programming (Space Optimization), Dynamic Programming |
| [public/solutions/min-cost-to-connect-all-points.json](../../public/solutions/min-cost-to-connect-all-points.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/min-stack.json](../../public/solutions/min-stack.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/minimize-hamming-distance-after-swap-operations.json](../../public/solutions/minimize-hamming-distance-after-swap-operations.json) | 1 methods — Union-Find + Hash Table |
| [public/solutions/minimize-maximum-pair-sum-in-array.json](../../public/solutions/minimize-maximum-pair-sum-in-array.json) | 1 methods — Greedy |
| [public/solutions/minimize-the-maximum-of-two-arrays.json](../../public/solutions/minimize-the-maximum-of-two-arrays.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/minimized-maximum-of-products-distributed-to-any-store.json](../../public/solutions/minimized-maximum-of-products-distributed-to-any-store.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/minimum-absolute-difference-in-bst.json](../../public/solutions/minimum-absolute-difference-in-bst.json) | 2 methods — Inorder Traversal, Explicit-Stack Inorder |
| [public/solutions/minimum-add-to-make-parentheses-valid.json](../../public/solutions/minimum-add-to-make-parentheses-valid.json) | 2 methods — Greedy + Stack, Greedy + Counting |
| [public/solutions/minimum-ascii-delete-sum-for-two-strings.json](../../public/solutions/minimum-ascii-delete-sum-for-two-strings.json) | 1 methods — Dynamic Programming |
| [public/solutions/minimum-bit-flips-to-convert-number.json](../../public/solutions/minimum-bit-flips-to-convert-number.json) | 1 methods — Bit Manipulation |
| [public/solutions/minimum-cost-of-a-path-with-special-roads.json](../../public/solutions/minimum-cost-of-a-path-with-special-roads.json) | 1 methods — Dijkstra |
| [public/solutions/minimum-cost-to-cut-a-stick.json](../../public/solutions/minimum-cost-to-cut-a-stick.json) | 2 methods — Dynamic Programming (Interval DP), Dynamic Programming (Another Enumeration Method) |
| [public/solutions/minimum-cost-to-hire-k-workers.json](../../public/solutions/minimum-cost-to-hire-k-workers.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/minimum-cost-to-make-at-least-one-valid-path-in-a-grid.json](../../public/solutions/minimum-cost-to-make-at-least-one-valid-path-in-a-grid.json) | 1 methods — Double-ended Queue BFS |
| [public/solutions/minimum-cost-to-move-chips-to-the-same-position.json](../../public/solutions/minimum-cost-to-move-chips-to-the-same-position.json) | 1 methods — Quick Thinking |
| [public/solutions/minimum-depth-of-binary-tree.json](../../public/solutions/minimum-depth-of-binary-tree.json) | 2 methods — Recursion, BFS |
| [public/solutions/minimum-difference-between-highest-and-lowest-of-k-scores.json](../../public/solutions/minimum-difference-between-highest-and-lowest-of-k-scores.json) | 1 methods — Sorting + Sliding Window |
| [public/solutions/minimum-difference-between-largest-and-smallest-value-in-three-moves.json](../../public/solutions/minimum-difference-between-largest-and-smallest-value-in-three-moves.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/minimum-distance-between-bst-nodes.json](../../public/solutions/minimum-distance-between-bst-nodes.json) | 1 methods — Inorder Traversal |
| [public/solutions/minimum-domino-rotations-for-equal-row.json](../../public/solutions/minimum-domino-rotations-for-equal-row.json) | 1 methods — Greedy |
| [public/solutions/minimum-edge-reversals-so-every-node-is-reachable.json](../../public/solutions/minimum-edge-reversals-so-every-node-is-reachable.json) | 2 methods — <!-- thinking:start -->, Rerooting + Explicit Stack |
| [public/solutions/minimum-edge-weight-equilibrium-queries-in-a-tree.json](../../public/solutions/minimum-edge-weight-equilibrium-queries-in-a-tree.json) | 1 methods — Binary Lifting for LCA |
| [public/solutions/minimum-falling-path-sum.json](../../public/solutions/minimum-falling-path-sum.json) | 1 methods — Dynamic Programming (Rolling Array) |
| [public/solutions/minimum-genetic-mutation.json](../../public/solutions/minimum-genetic-mutation.json) | 1 methods — BFS |
| [public/solutions/minimum-height-trees.json](../../public/solutions/minimum-height-trees.json) | 1 methods — Topological Sorting |
| [public/solutions/minimum-increment-to-make-array-unique.json](../../public/solutions/minimum-increment-to-make-array-unique.json) | 2 methods — Sorting + Greedy, Counting + Greedy |
| [public/solutions/minimum-interval-to-include-each-query.json](../../public/solutions/minimum-interval-to-include-each-query.json) | 1 methods — Sorting + Offline Query + Priority Queue (Min Heap) |
| [public/solutions/minimum-jumps-to-reach-home.json](../../public/solutions/minimum-jumps-to-reach-home.json) | 1 methods — BFS |
| [public/solutions/minimum-length-of-string-after-deleting-similar-ends.json](../../public/solutions/minimum-length-of-string-after-deleting-similar-ends.json) | 1 methods — Two pointers |
| [public/solutions/minimum-limit-of-balls-in-a-bag.json](../../public/solutions/minimum-limit-of-balls-in-a-bag.json) | 1 methods — Binary Search |
| [public/solutions/minimum-number-of-arrows-to-burst-balloons.json](../../public/solutions/minimum-number-of-arrows-to-burst-balloons.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/minimum-number-of-days-to-disconnect-island.json](../../public/solutions/minimum-number-of-days-to-disconnect-island.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/minimum-number-of-days-to-make-m-bouquets.json](../../public/solutions/minimum-number-of-days-to-make-m-bouquets.json) | 1 methods — Binary Search |
| [public/solutions/minimum-number-of-refueling-stops.json](../../public/solutions/minimum-number-of-refueling-stops.json) | 1 methods — Greedy + Priority Queue (Max-Heap) |
| [public/solutions/minimum-number-of-removals-to-make-mountain-array.json](../../public/solutions/minimum-number-of-removals-to-make-mountain-array.json) | 1 methods — Dynamic Programming |
| [public/solutions/minimum-number-of-taps-to-open-to-water-a-garden.json](../../public/solutions/minimum-number-of-taps-to-open-to-water-a-garden.json) | 1 methods — Greedy |
| [public/solutions/minimum-obstacle-removal-to-reach-corner.json](../../public/solutions/minimum-obstacle-removal-to-reach-corner.json) | 1 methods — Double-Ended Queue BFS |
| [public/solutions/minimum-operations-to-convert-number.json](../../public/solutions/minimum-operations-to-convert-number.json) | 3 methods — BFS, BFS (Level Order), Bidirectional BFS |
| [public/solutions/minimum-operations-to-halve-array-sum.json](../../public/solutions/minimum-operations-to-halve-array-sum.json) | 1 methods — Greedy + Priority Queue (Max Heap) |
| [public/solutions/minimum-operations-to-reduce-x-to-zero.json](../../public/solutions/minimum-operations-to-reduce-x-to-zero.json) | 2 methods — Hash Table + Prefix Sum, Two Pointers |
| [public/solutions/minimum-path-sum.json](../../public/solutions/minimum-path-sum.json) | 1 methods — Dynamic Programming |
| [public/solutions/minimum-recolors-to-get-k-consecutive-black-blocks.json](../../public/solutions/minimum-recolors-to-get-k-consecutive-black-blocks.json) | 1 methods — Sliding Window |
| [public/solutions/minimum-remove-to-make-valid-parentheses.json](../../public/solutions/minimum-remove-to-make-valid-parentheses.json) | 1 methods — Two Passes |
| [public/solutions/minimum-score-triangulation-of-polygon.json](../../public/solutions/minimum-score-triangulation-of-polygon.json) | 3 methods — Memoization, Dynamic Programming, Dynamic Programming (Alternative Implementation) |
| [public/solutions/minimum-size-subarray-sum.json](../../public/solutions/minimum-size-subarray-sum.json) | 2 methods — Prefix Sum + Binary Search, Two Pointers |
| [public/solutions/minimum-speed-to-arrive-on-time.json](../../public/solutions/minimum-speed-to-arrive-on-time.json) | 1 methods — Binary Search |
| [public/solutions/minimum-subsequence-in-non-increasing-order.json](../../public/solutions/minimum-subsequence-in-non-increasing-order.json) | 1 methods — Sorting |
| [public/solutions/minimum-suffix-flips.json](../../public/solutions/minimum-suffix-flips.json) | 1 methods — Greedy |
| [public/solutions/minimum-swaps-to-group-all-1s-together-ii.json](../../public/solutions/minimum-swaps-to-group-all-1s-together-ii.json) | 1 methods — Sliding Window |
| [public/solutions/minimum-time-to-complete-trips.json](../../public/solutions/minimum-time-to-complete-trips.json) | 1 methods — Binary Search |
| [public/solutions/minimum-time-to-repair-cars.json](../../public/solutions/minimum-time-to-repair-cars.json) | 1 methods — Binary Search |
| [public/solutions/minimum-time-to-visit-a-cell-in-a-grid.json](../../public/solutions/minimum-time-to-visit-a-cell-in-a-grid.json) | 1 methods — Shortest Path + Priority Queue (Min Heap) |
| [public/solutions/minimum-weighted-subgraph-with-the-required-paths.json](../../public/solutions/minimum-weighted-subgraph-with-the-required-paths.json) | 1 methods — Reference approach |
| [public/solutions/minimum-window-substring.json](../../public/solutions/minimum-window-substring.json) | 1 methods — Counting + Two Pointers |
| [public/solutions/missing-number.json](../../public/solutions/missing-number.json) | 2 methods — Bitwise Operation, Mathematics |
| [public/solutions/MIT-walkccc.txt](../../public/solutions/MIT-walkccc.txt) | Static resource or license |
| [public/solutions/modify-graph-edge-weights.json](../../public/solutions/modify-graph-edge-weights.json) | 1 methods — Shortest Path (Dijkstra's Algorithm) |
| [public/solutions/monotone-increasing-digits.json](../../public/solutions/monotone-increasing-digits.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/most-frequent-subtree-sum.json](../../public/solutions/most-frequent-subtree-sum.json) | 2 methods — Hash Table + DFS, Hash Table + Explicit Stack |
| [public/solutions/most-stones-removed-with-same-row-or-column.json](../../public/solutions/most-stones-removed-with-same-row-or-column.json) | 2 methods — Union-Find, Union-Find (Optimized) |
| [public/solutions/move-zeroes.json](../../public/solutions/move-zeroes.json) | 1 methods — Two Pointers |
| [public/solutions/my-calendar-i.json](../../public/solutions/my-calendar-i.json) | 1 methods — Ordered Set |
| [public/solutions/my-calendar-iii.json](../../public/solutions/my-calendar-iii.json) | 1 methods — Segment Tree |
| [public/solutions/n-ary-tree-level-order-traversal.json](../../public/solutions/n-ary-tree-level-order-traversal.json) | 2 methods — BFS, DFS |
| [public/solutions/n-queens-ii.json](../../public/solutions/n-queens-ii.json) | 1 methods — Backtracking |
| [public/solutions/n-queens.json](../../public/solutions/n-queens.json) | 1 methods — DFS (Backtracking) |
| [public/solutions/nearest-exit-from-entrance-in-maze.json](../../public/solutions/nearest-exit-from-entrance-in-maze.json) | 1 methods — BFS |
| [public/solutions/network-delay-time.json](../../public/solutions/network-delay-time.json) | 2 methods — Naive Dijkstra Algorithm, Heap-Optimized Dijkstra Algorithm |
| [public/solutions/new-21-game.json](../../public/solutions/new-21-game.json) | 3 methods — Memoized Search, Dynamic Programming, Dynamic Programming |
| [public/solutions/next-greater-element-i.json](../../public/solutions/next-greater-element-i.json) | 1 methods — Monotonic Stack |
| [public/solutions/next-greater-element-ii.json](../../public/solutions/next-greater-element-ii.json) | 1 methods — Monotonic Stack |
| [public/solutions/next-greater-element-iv.json](../../public/solutions/next-greater-element-iv.json) | 1 methods — Sorting + Ordered Set |
| [public/solutions/non-decreasing-subsequences.json](../../public/solutions/non-decreasing-subsequences.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/non-negative-integers-without-consecutive-ones.json](../../public/solutions/non-negative-integers-without-consecutive-ones.json) | 1 methods — Digit DP |
| [public/solutions/non-overlapping-intervals.json](../../public/solutions/non-overlapping-intervals.json) | 1 methods — Sorting + Greedy |
| [public/solutions/nth-magical-number.json](../../public/solutions/nth-magical-number.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/number-of-1-bits.json](../../public/solutions/number-of-1-bits.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/number-of-atoms.json](../../public/solutions/number-of-atoms.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/number-of-closed-islands.json](../../public/solutions/number-of-closed-islands.json) | 2 methods — DFS, Union-Find |
| [public/solutions/number-of-dice-rolls-with-target-sum.json](../../public/solutions/number-of-dice-rolls-with-target-sum.json) | 2 methods — Dynamic Programming, Dynamic Programming (Rolling Array) |
| [public/solutions/number-of-digit-one.json](../../public/solutions/number-of-digit-one.json) | 1 methods — Digit DP |
| [public/solutions/number-of-enclaves.json](../../public/solutions/number-of-enclaves.json) | 4 methods — <!-- thinking:start -->, <!-- thinking:start -->, <!-- thinking:start -->, Explicit Stack |
| [public/solutions/number-of-flowers-in-full-bloom.json](../../public/solutions/number-of-flowers-in-full-bloom.json) | 2 methods — Sorting + Binary Search, Difference Array + Sorting + Offline Query |
| [public/solutions/number-of-good-paths.json](../../public/solutions/number-of-good-paths.json) | 1 methods — Sorting + Union Find |
| [public/solutions/number-of-islands.json](../../public/solutions/number-of-islands.json) | 4 methods — DFS, BFS, Union-Find, Explicit Stack |
| [public/solutions/number-of-longest-increasing-subsequence.json](../../public/solutions/number-of-longest-increasing-subsequence.json) | 2 methods — Dynamic Programming, Binary Indexed Tree |
| [public/solutions/number-of-operations-to-make-network-connected.json](../../public/solutions/number-of-operations-to-make-network-connected.json) | 1 methods — Union-Find |
| [public/solutions/number-of-orders-in-the-backlog.json](../../public/solutions/number-of-orders-in-the-backlog.json) | 1 methods — Priority Queue (Max-Min Heap) + Simulation |
| [public/solutions/number-of-pairs-satisfying-inequality.json](../../public/solutions/number-of-pairs-satisfying-inequality.json) | 1 methods — Binary Indexed Tree |
| [public/solutions/number-of-provinces.json](../../public/solutions/number-of-provinces.json) | 2 methods — DFS, Union-Find |
| [public/solutions/number-of-restricted-paths-from-first-to-last-node.json](../../public/solutions/number-of-restricted-paths-from-first-to-last-node.json) | 2 methods — Dijkstra + Memoization, Dijkstra + Dynamic Programming |
| [public/solutions/number-of-squareful-arrays.json](../../public/solutions/number-of-squareful-arrays.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/number-of-students-unable-to-eat-lunch.json](../../public/solutions/number-of-students-unable-to-eat-lunch.json) | 1 methods — Counting |
| [public/solutions/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold.json](../../public/solutions/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold.json) | 1 methods — Sliding Window |
| [public/solutions/number-of-subsequences-that-satisfy-the-given-sum-condition.json](../../public/solutions/number-of-subsequences-that-satisfy-the-given-sum-condition.json) | 1 methods — Sorting + Binary Search |
| [public/solutions/number-of-substrings-containing-all-three-characters.json](../../public/solutions/number-of-substrings-containing-all-three-characters.json) | 2 methods — Single Pass, Sliding Window |
| [public/solutions/number-of-visible-people-in-a-queue.json](../../public/solutions/number-of-visible-people-in-a-queue.json) | 1 methods — Monotonic Stack |
| [public/solutions/number-of-ways-to-arrive-at-destination.json](../../public/solutions/number-of-ways-to-arrive-at-destination.json) | 1 methods — Naive Dijkstra Algorithm |
| [public/solutions/number-of-ways-to-paint-n-3-grid.json](../../public/solutions/number-of-ways-to-paint-n-3-grid.json) | 2 methods — Recursion, State Compression + Dynamic Programming |
| [public/solutions/numbers-at-most-n-given-digit-set.json](../../public/solutions/numbers-at-most-n-given-digit-set.json) | 1 methods — Digit DP |
| [public/solutions/numbers-with-repeated-digits.json](../../public/solutions/numbers-with-repeated-digits.json) | 1 methods — State Compression + Digit DP |
| [public/solutions/odd-even-linked-list.json](../../public/solutions/odd-even-linked-list.json) | 1 methods — Single Pass |
| [public/solutions/ones-and-zeroes.json](../../public/solutions/ones-and-zeroes.json) | 2 methods — Dynamic Programming, Dynamic Programming (Space Optimization) |
| [public/solutions/online-election.json](../../public/solutions/online-election.json) | 1 methods — Binary Search |
| [public/solutions/online-stock-span.json](../../public/solutions/online-stock-span.json) | 1 methods — Monotonic Stack |
| [public/solutions/open-the-lock.json](../../public/solutions/open-the-lock.json) | 3 methods — <!-- thinking:start -->, <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/out-of-boundary-paths.json](../../public/solutions/out-of-boundary-paths.json) | 1 methods — Memoization Search |
| [public/solutions/pacific-atlantic-water-flow.json](../../public/solutions/pacific-atlantic-water-flow.json) | 1 methods — BFS |
| [public/solutions/painting-a-grid-with-three-different-colors.json](../../public/solutions/painting-a-grid-with-three-different-colors.json) | 1 methods — State Compression + Dynamic Programming |
| [public/solutions/palindrome-linked-list.json](../../public/solutions/palindrome-linked-list.json) | 1 methods — Fast and Slow Pointers |
| [public/solutions/palindrome-partitioning-ii.json](../../public/solutions/palindrome-partitioning-ii.json) | 1 methods — Dynamic Programming |
| [public/solutions/palindrome-partitioning-iv.json](../../public/solutions/palindrome-partitioning-iv.json) | 1 methods — Dynamic Programming |
| [public/solutions/palindrome-partitioning.json](../../public/solutions/palindrome-partitioning.json) | 1 methods — Preprocessing + DFS (Backtracking) |
| [public/solutions/palindromic-substrings.json](../../public/solutions/palindromic-substrings.json) | 2 methods — Expand Around Center, Manacher's Algorithm |
| [public/solutions/parallel-courses-iii.json](../../public/solutions/parallel-courses-iii.json) | 1 methods — Topological Sorting + Dynamic Programming |
| [public/solutions/parsing-a-boolean-expression.json](../../public/solutions/parsing-a-boolean-expression.json) | 1 methods — Stack |
| [public/solutions/partition-array-into-two-arrays-to-minimize-sum-difference.json](../../public/solutions/partition-array-into-two-arrays-to-minimize-sum-difference.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/partition-equal-subset-sum.json](../../public/solutions/partition-equal-subset-sum.json) | 2 methods — Dynamic Programming, Dynamic Programming (Space Optimization) |
| [public/solutions/partition-labels.json](../../public/solutions/partition-labels.json) | 1 methods — Greedy |
| [public/solutions/partition-list.json](../../public/solutions/partition-list.json) | 1 methods — Simulation |
| [public/solutions/partition-string-into-minimum-beautiful-substrings.json](../../public/solutions/partition-string-into-minimum-beautiful-substrings.json) | 1 methods — Memoization Search |
| [public/solutions/partition-to-k-equal-sum-subsets.json](../../public/solutions/partition-to-k-equal-sum-subsets.json) | 3 methods — DFS + Pruning, State Compression + Memoization, Dynamic Programming |
| [public/solutions/pascals-triangle-ii.json](../../public/solutions/pascals-triangle-ii.json) | 1 methods — Recursion |
| [public/solutions/pascals-triangle.json](../../public/solutions/pascals-triangle.json) | 1 methods — Simulation |
| [public/solutions/patching-array.json](../../public/solutions/patching-array.json) | 1 methods — Greedy |
| [public/solutions/path-sum-ii.json](../../public/solutions/path-sum-ii.json) | 1 methods — DFS |
| [public/solutions/path-sum-iii.json](../../public/solutions/path-sum-iii.json) | 1 methods — Hash Table + Prefix Sum + Recursion |
| [public/solutions/path-sum.json](../../public/solutions/path-sum.json) | 1 methods — Recursion |
| [public/solutions/path-with-maximum-gold.json](../../public/solutions/path-with-maximum-gold.json) | 1 methods — DFS |
| [public/solutions/path-with-maximum-probability.json](../../public/solutions/path-with-maximum-probability.json) | 1 methods — Heap-Optimized Dijkstra Algorithm |
| [public/solutions/path-with-minimum-effort.json](../../public/solutions/path-with-minimum-effort.json) | 3 methods — Union-Find, Binary Search + BFS, Heap-optimized Dijkstra Algorithm |
| [public/solutions/peak-index-in-a-mountain-array.json](../../public/solutions/peak-index-in-a-mountain-array.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/perfect-squares.json](../../public/solutions/perfect-squares.json) | 2 methods — Dynamic Programming (Complete Knapsack), Optimized Dynamic Programming |
| [public/solutions/permutation-in-string.json](../../public/solutions/permutation-in-string.json) | 1 methods — Sliding Window |
| [public/solutions/permutations-ii.json](../../public/solutions/permutations-ii.json) | 1 methods — Sorting + Backtracking |
| [public/solutions/permutations.json](../../public/solutions/permutations.json) | 1 methods — DFS (Backtracking) |
| [public/solutions/plates-between-candles.json](../../public/solutions/plates-between-candles.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/platform-cores.json](../../public/solutions/platform-cores.json) | 8 keyed entries |
| [public/solutions/plus-one.json](../../public/solutions/plus-one.json) | 1 methods — Simulation |
| [public/solutions/possible-bipartition.json](../../public/solutions/possible-bipartition.json) | 3 methods — <!-- thinking:start -->, <!-- thinking:start -->, Explicit-Stack Coloring |
| [public/solutions/predict-the-winner.json](../../public/solutions/predict-the-winner.json) | 2 methods — Memoization Search, Dynamic Programming |
| [public/solutions/preimage-size-of-factorial-zeroes-function.json](../../public/solutions/preimage-size-of-factorial-zeroes-function.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/process-restricted-friend-requests.json](../../public/solutions/process-restricted-friend-requests.json) | 1 methods — Union-Find |
| [public/solutions/process-tasks-using-servers.json](../../public/solutions/process-tasks-using-servers.json) | 1 methods — Priority Queue (Min-Heap) |
| [public/solutions/product-of-array-except-self.json](../../public/solutions/product-of-array-except-self.json) | 1 methods — Two Passes |
| [public/solutions/profitable-schemes.json](../../public/solutions/profitable-schemes.json) | 2 methods — recursion with memoization, Dynamic Programming |
| [public/solutions/pyramid-transition-matrix.json](../../public/solutions/pyramid-transition-matrix.json) | 1 methods — Memoization |
| [public/solutions/query-kth-smallest-trimmed-number.json](../../public/solutions/query-kth-smallest-trimmed-number.json) | 1 methods — Simulation |
| [public/solutions/rabbits-in-forest.json](../../public/solutions/rabbits-in-forest.json) | 1 methods — Greedy + Hash Map |
| [public/solutions/range-module.json](../../public/solutions/range-module.json) | 1 methods — Segment Tree |
| [public/solutions/range-sum-of-bst.json](../../public/solutions/range-sum-of-bst.json) | 1 methods — DFS |
| [public/solutions/range-sum-of-sorted-subarray-sums.json](../../public/solutions/range-sum-of-sorted-subarray-sums.json) | 1 methods — Simulation |
| [public/solutions/range-sum-query-2d-immutable.json](../../public/solutions/range-sum-query-2d-immutable.json) | 1 methods — Two-dimensional Prefix Sum |
| [public/solutions/range-sum-query-immutable.json](../../public/solutions/range-sum-query-immutable.json) | 1 methods — Prefix Sum |
| [public/solutions/range-sum-query-mutable.json](../../public/solutions/range-sum-query-mutable.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/reachable-nodes-in-subdivided-graph.json](../../public/solutions/reachable-nodes-in-subdivided-graph.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/reachable-nodes-with-restrictions.json](../../public/solutions/reachable-nodes-with-restrictions.json) | 3 methods — DFS, BFS, Explicit Stack |
| [public/solutions/reconstruct-itinerary.json](../../public/solutions/reconstruct-itinerary.json) | 1 methods — Eulerian Path |
| [public/solutions/recover-binary-search-tree.json](../../public/solutions/recover-binary-search-tree.json) | 1 methods — In-order Traversal |
| [public/solutions/reducing-dishes.json](../../public/solutions/reducing-dishes.json) | 1 methods — Greedy + Sorting |
| [public/solutions/redundant-connection-ii.json](../../public/solutions/redundant-connection-ii.json) | 2 methods — Union-Find, Union-Find (Template Approach) |
| [public/solutions/redundant-connection.json](../../public/solutions/redundant-connection.json) | 2 methods — Union-Find, Union-Find (Template Approach) |
| [public/solutions/regions-cut-by-slashes.json](../../public/solutions/regions-cut-by-slashes.json) | 1 methods — Union-Find |
| [public/solutions/regular-expression-matching.json](../../public/solutions/regular-expression-matching.json) | 2 methods — Memoization Search, Dynamic Programming |
| [public/solutions/relative-ranks.json](../../public/solutions/relative-ranks.json) | 1 methods — Sorting |
| [public/solutions/remove-all-adjacent-duplicates-in-string-ii.json](../../public/solutions/remove-all-adjacent-duplicates-in-string-ii.json) | 1 methods — Stack |
| [public/solutions/remove-all-adjacent-duplicates-in-string.json](../../public/solutions/remove-all-adjacent-duplicates-in-string.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/remove-boxes.json](../../public/solutions/remove-boxes.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/remove-covered-intervals.json](../../public/solutions/remove-covered-intervals.json) | 1 methods — Sorting |
| [public/solutions/remove-duplicate-letters.json](../../public/solutions/remove-duplicate-letters.json) | 1 methods — Stack |
| [public/solutions/remove-duplicates-from-sorted-array-ii.json](../../public/solutions/remove-duplicates-from-sorted-array-ii.json) | 1 methods — Single Pass |
| [public/solutions/remove-duplicates-from-sorted-array.json](../../public/solutions/remove-duplicates-from-sorted-array.json) | 1 methods — Single Pass |
| [public/solutions/remove-duplicates-from-sorted-list-ii.json](../../public/solutions/remove-duplicates-from-sorted-list-ii.json) | 1 methods — Single Pass |
| [public/solutions/remove-duplicates-from-sorted-list.json](../../public/solutions/remove-duplicates-from-sorted-list.json) | 1 methods — Single Pass |
| [public/solutions/remove-element.json](../../public/solutions/remove-element.json) | 1 methods — One Pass |
| [public/solutions/remove-invalid-parentheses.json](../../public/solutions/remove-invalid-parentheses.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/remove-k-digits.json](../../public/solutions/remove-k-digits.json) | 1 methods — Greedy Algorithm |
| [public/solutions/remove-linked-list-elements.json](../../public/solutions/remove-linked-list-elements.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/remove-max-number-of-edges-to-keep-graph-fully-traversable.json](../../public/solutions/remove-max-number-of-edges-to-keep-graph-fully-traversable.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/remove-nodes-from-linked-list.json](../../public/solutions/remove-nodes-from-linked-list.json) | 2 methods — Monotonic Stack (Array), Monotonic Stack (In-place List) |
| [public/solutions/remove-nth-node-from-end-of-list.json](../../public/solutions/remove-nth-node-from-end-of-list.json) | 1 methods — Fast and Slow Pointers |
| [public/solutions/remove-outermost-parentheses.json](../../public/solutions/remove-outermost-parentheses.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/remove-stones-to-minimize-the-total.json](../../public/solutions/remove-stones-to-minimize-the-total.json) | 1 methods — Greedy + Priority Queue (Max Heap) |
| [public/solutions/remove-zero-sum-consecutive-nodes-from-linked-list.json](../../public/solutions/remove-zero-sum-consecutive-nodes-from-linked-list.json) | 1 methods — Prefix Sum + Hash Table |
| [public/solutions/removing-stars-from-a-string.json](../../public/solutions/removing-stars-from-a-string.json) | 1 methods — Stack Simulation |
| [public/solutions/reorder-list.json](../../public/solutions/reorder-list.json) | 1 methods — Fast and Slow Pointers + Reverse List + Merge Lists |
| [public/solutions/reorder-routes-to-make-all-paths-lead-to-the-city-zero.json](../../public/solutions/reorder-routes-to-make-all-paths-lead-to-the-city-zero.json) | 3 methods — DFS, BFS, Explicit Stack |
| [public/solutions/reorganize-string.json](../../public/solutions/reorganize-string.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/repeated-dna-sequences.json](../../public/solutions/repeated-dna-sequences.json) | 1 methods — Hash Table |
| [public/solutions/repeated-substring-pattern.json](../../public/solutions/repeated-substring-pattern.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/replace-non-coprime-numbers-in-array.json](../../public/solutions/replace-non-coprime-numbers-in-array.json) | 1 methods — Stack |
| [public/solutions/replace-the-substring-for-balanced-string.json](../../public/solutions/replace-the-substring-for-balanced-string.json) | 1 methods — Counting + Two Pointers |
| [public/solutions/replace-words.json](../../public/solutions/replace-words.json) | 1 methods — Trie |
| [public/solutions/restore-ip-addresses.json](../../public/solutions/restore-ip-addresses.json) | 1 methods — DFS |
| [public/solutions/reveal-cards-in-increasing-order.json](../../public/solutions/reveal-cards-in-increasing-order.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/reverse-bits.json](../../public/solutions/reverse-bits.json) | 1 methods — Bit Manipulation |
| [public/solutions/reverse-linked-list-ii.json](../../public/solutions/reverse-linked-list-ii.json) | 1 methods — Simulation |
| [public/solutions/reverse-linked-list.json](../../public/solutions/reverse-linked-list.json) | 2 methods — Head Insertion Method, Recursion |
| [public/solutions/reverse-nodes-in-even-length-groups.json](../../public/solutions/reverse-nodes-in-even-length-groups.json) | 1 methods — Reference approach |
| [public/solutions/reverse-nodes-in-k-group.json](../../public/solutions/reverse-nodes-in-k-group.json) | 1 methods — Simulation |
| [public/solutions/reverse-only-letters.json](../../public/solutions/reverse-only-letters.json) | 1 methods — Two Pointers |
| [public/solutions/reverse-pairs.json](../../public/solutions/reverse-pairs.json) | 3 methods — <!-- thinking:start -->, <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/reverse-prefix-of-word.json](../../public/solutions/reverse-prefix-of-word.json) | 1 methods — Simulation |
| [public/solutions/reverse-string-ii.json](../../public/solutions/reverse-string-ii.json) | 1 methods — Two Pointers |
| [public/solutions/reverse-string.json](../../public/solutions/reverse-string.json) | 1 methods — Two Pointers |
| [public/solutions/reverse-substrings-between-each-pair-of-parentheses.json](../../public/solutions/reverse-substrings-between-each-pair-of-parentheses.json) | 2 methods — Simulation, Brain Teaser |
| [public/solutions/reverse-vowels-of-a-string.json](../../public/solutions/reverse-vowels-of-a-string.json) | 1 methods — Two Pointers |
| [public/solutions/reverse-words-in-a-string-iii.json](../../public/solutions/reverse-words-in-a-string-iii.json) | 1 methods — Simulation |
| [public/solutions/reverse-words-in-a-string.json](../../public/solutions/reverse-words-in-a-string.json) | 1 methods — Two Pointers |
| [public/solutions/rotate-image.json](../../public/solutions/rotate-image.json) | 1 methods — In-place Rotation |
| [public/solutions/rotate-list.json](../../public/solutions/rotate-list.json) | 1 methods — Fast and Slow Pointers + Link List Concatenation |
| [public/solutions/rotting-oranges.json](../../public/solutions/rotting-oranges.json) | 1 methods — BFS |
| [public/solutions/running-sum-of-1d-array.json](../../public/solutions/running-sum-of-1d-array.json) | 1 methods — Prefix Sum |
| [public/solutions/russian-doll-envelopes.json](../../public/solutions/russian-doll-envelopes.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/same-tree.json](../../public/solutions/same-tree.json) | 2 methods — DFS, BFS |
| [public/solutions/satisfiability-of-equality-equations.json](../../public/solutions/satisfiability-of-equality-equations.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/score-after-flipping-matrix.json](../../public/solutions/score-after-flipping-matrix.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/score-of-parentheses.json](../../public/solutions/score-of-parentheses.json) | 1 methods — Counting |
| [public/solutions/search-a-2d-matrix-ii.json](../../public/solutions/search-a-2d-matrix-ii.json) | 2 methods — Binary Search, Search from Bottom-Left or Top-Right |
| [public/solutions/search-a-2d-matrix.json](../../public/solutions/search-a-2d-matrix.json) | 2 methods — Binary Search, Search from the Bottom Left or Top Right |
| [public/solutions/search-in-a-binary-search-tree.json](../../public/solutions/search-in-a-binary-search-tree.json) | 1 methods — Recursion |
| [public/solutions/search-in-rotated-sorted-array-ii.json](../../public/solutions/search-in-rotated-sorted-array-ii.json) | 1 methods — Binary Search |
| [public/solutions/search-in-rotated-sorted-array.json](../../public/solutions/search-in-rotated-sorted-array.json) | 1 methods — Binary Search |
| [public/solutions/search-insert-position.json](../../public/solutions/search-insert-position.json) | 2 methods — Binary Search, Binary Search (Built-in Function) |
| [public/solutions/search-suggestions-system.json](../../public/solutions/search-suggestions-system.json) | 1 methods — Sorting + Trie |
| [public/solutions/seat-reservation-manager.json](../../public/solutions/seat-reservation-manager.json) | 1 methods — Priority Queue (Min-Heap) |
| [public/solutions/second-minimum-time-to-reach-destination.json](../../public/solutions/second-minimum-time-to-reach-destination.json) | 1 methods — Reference approach |
| [public/solutions/sentence-similarity-iii.json](../../public/solutions/sentence-similarity-iii.json) | 1 methods — Two Pointers |
| [public/solutions/serialize-and-deserialize-binary-tree.json](../../public/solutions/serialize-and-deserialize-binary-tree.json) | 1 methods — Level Order Traversal |
| [public/solutions/serialize-and-deserialize-bst.json](../../public/solutions/serialize-and-deserialize-bst.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/set-intersection-size-at-least-two.json](../../public/solutions/set-intersection-size-at-least-two.json) | 1 methods — Sorting + Greedy |
| [public/solutions/set-matrix-zeroes.json](../../public/solutions/set-matrix-zeroes.json) | 2 methods — Array Mark, Mark in Place |
| [public/solutions/set-mismatch.json](../../public/solutions/set-mismatch.json) | 3 methods — Mathematics, Hash Table, Bit Operation |
| [public/solutions/shortest-bridge.json](../../public/solutions/shortest-bridge.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/shortest-common-supersequence.json](../../public/solutions/shortest-common-supersequence.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/shortest-palindrome.json](../../public/solutions/shortest-palindrome.json) | 2 methods — <!-- thinking:start -->, KMP Algorithm |
| [public/solutions/shortest-path-in-a-grid-with-obstacles-elimination.json](../../public/solutions/shortest-path-in-a-grid-with-obstacles-elimination.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/shortest-path-in-binary-matrix.json](../../public/solutions/shortest-path-in-binary-matrix.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/shortest-path-to-get-all-keys.json](../../public/solutions/shortest-path-to-get-all-keys.json) | 1 methods — State Compression + BFS |
| [public/solutions/shortest-path-visiting-all-nodes.json](../../public/solutions/shortest-path-visiting-all-nodes.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/shortest-path-with-alternating-colors.json](../../public/solutions/shortest-path-with-alternating-colors.json) | 1 methods — BFS |
| [public/solutions/shortest-subarray-with-sum-at-least-k.json](../../public/solutions/shortest-subarray-with-sum-at-least-k.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/similar-string-groups.json](../../public/solutions/similar-string-groups.json) | 1 methods — Union-Find |
| [public/solutions/simplify-path.json](../../public/solutions/simplify-path.json) | 1 methods — Stack |
| [public/solutions/single-element-in-a-sorted-array.json](../../public/solutions/single-element-in-a-sorted-array.json) | 1 methods — Binary Search |
| [public/solutions/single-number-ii.json](../../public/solutions/single-number-ii.json) | 2 methods — Bitwise Operation, Digital Circuit |
| [public/solutions/single-number-iii.json](../../public/solutions/single-number-iii.json) | 1 methods — Bitwise Operation |
| [public/solutions/single-number.json](../../public/solutions/single-number.json) | 1 methods — Bitwise Operation |
| [public/solutions/single-threaded-cpu.json](../../public/solutions/single-threaded-cpu.json) | 1 methods — Sorting + Priority Queue (Min Heap) |
| [public/solutions/sliding-puzzle.json](../../public/solutions/sliding-puzzle.json) | 2 methods — BFS, A* Search |
| [public/solutions/sliding-window-maximum.json](../../public/solutions/sliding-window-maximum.json) | 2 methods — Priority Queue (Max-Heap), Monotonic Queue |
| [public/solutions/sliding-window-median.json](../../public/solutions/sliding-window-median.json) | 2 methods — Dual Priority Queues (Min-Heap and Max-Heap) + Lazy Deletion, Ordered Set |
| [public/solutions/smallest-number-in-infinite-set.json](../../public/solutions/smallest-number-in-infinite-set.json) | 1 methods — Ordered Set + Simulation |
| [public/solutions/smallest-range-covering-elements-from-k-lists.json](../../public/solutions/smallest-range-covering-elements-from-k-lists.json) | 1 methods — Sorting + Sliding Window |
| [public/solutions/smallest-string-with-a-given-numeric-value.json](../../public/solutions/smallest-string-with-a-given-numeric-value.json) | 1 methods — Greedy |
| [public/solutions/smallest-string-with-swaps.json](../../public/solutions/smallest-string-with-swaps.json) | 1 methods — Union-Find |
| [public/solutions/smallest-subarrays-with-maximum-bitwise-or.json](../../public/solutions/smallest-subarrays-with-maximum-bitwise-or.json) | 1 methods — Reverse Traversal |
| [public/solutions/smallest-subsequence-of-distinct-characters.json](../../public/solutions/smallest-subsequence-of-distinct-characters.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/smallest-subtree-with-all-the-deepest-nodes.json](../../public/solutions/smallest-subtree-with-all-the-deepest-nodes.json) | 1 methods — Recursion |
| [public/solutions/smallest-sufficient-team.json](../../public/solutions/smallest-sufficient-team.json) | 1 methods — State Compression Dynamic Programming |
| [public/solutions/snakes-and-ladders.json](../../public/solutions/snakes-and-ladders.json) | 1 methods — BFS |
| [public/solutions/snapshot-array.json](../../public/solutions/snapshot-array.json) | 1 methods — Array + Binary Search |
| [public/solutions/sort-array-by-parity-ii.json](../../public/solutions/sort-array-by-parity-ii.json) | 1 methods — Two Pointers |
| [public/solutions/sort-array-by-parity.json](../../public/solutions/sort-array-by-parity.json) | 1 methods — Two Pointers |
| [public/solutions/sort-characters-by-frequency.json](../../public/solutions/sort-characters-by-frequency.json) | 1 methods — Hash Table + Sorting |
| [public/solutions/sort-colors.json](../../public/solutions/sort-colors.json) | 3 methods — Brute · selection sort, Better · count and rewrite, Best · one-pass three-way partition |
| [public/solutions/sort-items-by-groups-respecting-dependencies.json](../../public/solutions/sort-items-by-groups-respecting-dependencies.json) | 1 methods — Topological Sorting |
| [public/solutions/sort-list.json](../../public/solutions/sort-list.json) | 1 methods — Merge Sort |
| [public/solutions/soup-servings.json](../../public/solutions/soup-servings.json) | 1 methods — Memoization Search |
| [public/solutions/special-array-with-x-elements-greater-than-or-equal-x.json](../../public/solutions/special-array-with-x-elements-greater-than-or-equal-x.json) | 2 methods — Brute Force Enumeration, Sorting + Binary Search |
| [public/solutions/spiral-matrix-ii.json](../../public/solutions/spiral-matrix-ii.json) | 1 methods — Simulation |
| [public/solutions/spiral-matrix-iv.json](../../public/solutions/spiral-matrix-iv.json) | 1 methods — Simulation |
| [public/solutions/spiral-matrix.json](../../public/solutions/spiral-matrix.json) | 2 methods — Simulation, Simulation (Space Optimization) |
| [public/solutions/split-a-string-in-balanced-strings.json](../../public/solutions/split-a-string-in-balanced-strings.json) | 1 methods — Greedy |
| [public/solutions/split-a-string-into-the-max-number-of-unique-substrings.json](../../public/solutions/split-a-string-into-the-max-number-of-unique-substrings.json) | 1 methods — Backtracking + Pruning |
| [public/solutions/split-array-into-fibonacci-sequence.json](../../public/solutions/split-array-into-fibonacci-sequence.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/split-array-largest-sum.json](../../public/solutions/split-array-largest-sum.json) | 1 methods — Binary Search |
| [public/solutions/split-linked-list-in-parts.json](../../public/solutions/split-linked-list-in-parts.json) | 1 methods — Simulation |
| [public/solutions/splitting-a-string-into-descending-consecutive-values.json](../../public/solutions/splitting-a-string-into-descending-consecutive-values.json) | 1 methods — DFS |
| [public/solutions/sqrtx.json](../../public/solutions/sqrtx.json) | 1 methods — Reference approach |
| [public/solutions/squares-of-a-sorted-array.json](../../public/solutions/squares-of-a-sorted-array.json) | 1 methods — Two Pointers |
| [public/solutions/stock-price-fluctuation.json](../../public/solutions/stock-price-fluctuation.json) | 1 methods — Hash Table + Ordered Set |
| [public/solutions/stone-game.json](../../public/solutions/stone-game.json) | 2 methods — Memoization Search, Dynamic Programming |
| [public/solutions/strange-printer-ii.json](../../public/solutions/strange-printer-ii.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/strange-printer.json](../../public/solutions/strange-printer.json) | 1 methods — Dynamic Programming |
| [public/solutions/string-compression.json](../../public/solutions/string-compression.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/string-without-aaa-or-bbb.json](../../public/solutions/string-without-aaa-or-bbb.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/subarray-product-less-than-k.json](../../public/solutions/subarray-product-less-than-k.json) | 1 methods — Two Pointers |
| [public/solutions/subarray-sum-equals-k.json](../../public/solutions/subarray-sum-equals-k.json) | 1 methods — Hash Table + Prefix Sum |
| [public/solutions/subarray-sums-divisible-by-k.json](../../public/solutions/subarray-sums-divisible-by-k.json) | 1 methods — Hash Table + Prefix Sum |
| [public/solutions/subarrays-with-k-different-integers.json](../../public/solutions/subarrays-with-k-different-integers.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/subsets-ii.json](../../public/solutions/subsets-ii.json) | 2 methods — Sorting + DFS, Sorting + Binary Enumeration |
| [public/solutions/subsets.json](../../public/solutions/subsets.json) | 2 methods — DFS (Backtracking), Binary Enumeration |
| [public/solutions/substrings-of-size-three-with-distinct-characters.json](../../public/solutions/substrings-of-size-three-with-distinct-characters.json) | 1 methods — Sliding Window |
| [public/solutions/subtree-of-another-tree.json](../../public/solutions/subtree-of-another-tree.json) | 1 methods — DFS |
| [public/solutions/successful-pairs-of-spells-and-potions.json](../../public/solutions/successful-pairs-of-spells-and-potions.json) | 1 methods — Sorting + Binary Search |
| [public/solutions/sudoku-solver.json](../../public/solutions/sudoku-solver.json) | 1 methods — Backtracking |
| [public/solutions/sum-of-all-subset-xor-totals.json](../../public/solutions/sum-of-all-subset-xor-totals.json) | 2 methods — Binary Enumeration, DFS (Depth-First Search) |
| [public/solutions/sum-of-distances-in-tree.json](../../public/solutions/sum-of-distances-in-tree.json) | 2 methods — Tree DP (Re-rooting), Re-rooting DP + Explicit Stack |
| [public/solutions/sum-of-left-leaves.json](../../public/solutions/sum-of-left-leaves.json) | 2 methods — Recursion, Stack |
| [public/solutions/sum-of-mutated-array-closest-to-target.json](../../public/solutions/sum-of-mutated-array-closest-to-target.json) | 1 methods — Sorting + Prefix Sum + Binary Search + Enumeration |
| [public/solutions/sum-of-square-numbers.json](../../public/solutions/sum-of-square-numbers.json) | 2 methods — Mathematics + Two Pointers, Mathematics |
| [public/solutions/sum-of-subarray-minimums.json](../../public/solutions/sum-of-subarray-minimums.json) | 1 methods — Monotonic Stack |
| [public/solutions/sum-of-subarray-ranges.json](../../public/solutions/sum-of-subarray-ranges.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/sum-root-to-leaf-numbers.json](../../public/solutions/sum-root-to-leaf-numbers.json) | 1 methods — DFS |
| [public/solutions/surrounded-regions.json](../../public/solutions/surrounded-regions.json) | 2 methods — Depth-First Search (DFS), Union-Find Set |
| [public/solutions/swap-nodes-in-pairs.json](../../public/solutions/swap-nodes-in-pairs.json) | 2 methods — Recursion, Iteration |
| [public/solutions/swapping-nodes-in-a-linked-list.json](../../public/solutions/swapping-nodes-in-a-linked-list.json) | 1 methods — Two Pointers |
| [public/solutions/swim-in-rising-water.json](../../public/solutions/swim-in-rising-water.json) | 1 methods — Union Find |
| [public/solutions/symmetric-tree.json](../../public/solutions/symmetric-tree.json) | 1 methods — Recursion |
| [public/solutions/take-gifts-from-the-richest-pile.json](../../public/solutions/take-gifts-from-the-richest-pile.json) | 1 methods — Priority Queue (Max Heap) |
| [public/solutions/take-k-of-each-character-from-left-and-right.json](../../public/solutions/take-k-of-each-character-from-left-and-right.json) | 1 methods — Sliding Window |
| [public/solutions/target-sum.json](../../public/solutions/target-sum.json) | 2 methods — Dynamic Programming, Dynamic Programming (Space Optimization) |
| [public/solutions/task-scheduler.json](../../public/solutions/task-scheduler.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/the-k-th-lexicographical-string-of-all-happy-strings-of-length-n.json](../../public/solutions/the-k-th-lexicographical-string-of-all-happy-strings-of-length-n.json) | 2 methods — DFS, Mathematics |
| [public/solutions/the-k-weakest-rows-in-a-matrix.json](../../public/solutions/the-k-weakest-rows-in-a-matrix.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/the-number-of-beautiful-subsets.json](../../public/solutions/the-number-of-beautiful-subsets.json) | 1 methods — Counting + Backtracking |
| [public/solutions/the-number-of-the-smallest-unoccupied-chair.json](../../public/solutions/the-number-of-the-smallest-unoccupied-chair.json) | 1 methods — Priority Queue (Min-Heap) |
| [public/solutions/time-based-key-value-store.json](../../public/solutions/time-based-key-value-store.json) | 1 methods — Hash Table + Ordered Set (or Binary Search) |
| [public/solutions/top-k-frequent-elements.json](../../public/solutions/top-k-frequent-elements.json) | 1 methods — Hash Table + Priority Queue (Min Heap) |
| [public/solutions/top-k-frequent-words.json](../../public/solutions/top-k-frequent-words.json) | 1 methods — Hash Table + Sorting |
| [public/solutions/total-cost-to-hire-k-workers.json](../../public/solutions/total-cost-to-hire-k-workers.json) | 1 methods — Priority Queue (Min Heap) |
| [public/solutions/transpose-matrix.json](../../public/solutions/transpose-matrix.json) | 1 methods — Simulation |
| [public/solutions/triangle.json](../../public/solutions/triangle.json) | 2 methods — Dynamic Programming, Dynamic Programming (Space Optimization) |
| [public/solutions/trim-a-binary-search-tree.json](../../public/solutions/trim-a-binary-search-tree.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/two-city-scheduling.json](../../public/solutions/two-city-scheduling.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/two-sum-ii-input-array-is-sorted.json](../../public/solutions/two-sum-ii-input-array-is-sorted.json) | 2 methods — Binary Search, Two Pointers |
| [public/solutions/two-sum.json](../../public/solutions/two-sum.json) | 1 methods — Hash Table |
| [public/solutions/ugly-number-ii.json](../../public/solutions/ugly-number-ii.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/ugly-number-iii.json](../../public/solutions/ugly-number-iii.json) | 1 methods — Binary Search + Inclusion-Exclusion Principle |
| [public/solutions/unique-binary-search-trees.json](../../public/solutions/unique-binary-search-trees.json) | 1 methods — Dynamic Programming |
| [public/solutions/unique-number-of-occurrences.json](../../public/solutions/unique-number-of-occurrences.json) | 1 methods — Hash Table |
| [public/solutions/unique-paths-ii.json](../../public/solutions/unique-paths-ii.json) | 2 methods — Memoization Search, Dynamic Programming |
| [public/solutions/unique-paths-iii.json](../../public/solutions/unique-paths-iii.json) | 1 methods — Backtracking |
| [public/solutions/unique-paths.json](../../public/solutions/unique-paths.json) | 3 methods — Dynamic Programming, Dynamic Programming (Prefilled Borders), Dynamic Programming (Rolling Array) |
| [public/solutions/univalued-binary-tree.json](../../public/solutions/univalued-binary-tree.json) | 1 methods — DFS |
| [public/solutions/using-a-robot-to-print-the-lexicographically-smallest-string.json](../../public/solutions/using-a-robot-to-print-the-lexicographically-smallest-string.json) | 1 methods — Greedy + Stack |
| [public/solutions/valid-anagram.json](../../public/solutions/valid-anagram.json) | 1 methods — Counting |
| [public/solutions/valid-arrangement-of-pairs.json](../../public/solutions/valid-arrangement-of-pairs.json) | 1 methods — Eulerian Path |
| [public/solutions/valid-palindrome-ii.json](../../public/solutions/valid-palindrome-ii.json) | 1 methods — Two Pointers |
| [public/solutions/valid-palindrome.json](../../public/solutions/valid-palindrome.json) | 1 methods — Two Pointers |
| [public/solutions/valid-parentheses.json](../../public/solutions/valid-parentheses.json) | 1 methods — Stack |
| [public/solutions/valid-parenthesis-string.json](../../public/solutions/valid-parenthesis-string.json) | 2 methods — Dynamic Programming, Greedy |
| [public/solutions/valid-perfect-square.json](../../public/solutions/valid-perfect-square.json) | 2 methods — Binary Search, Mathematics |
| [public/solutions/valid-triangle-number.json](../../public/solutions/valid-triangle-number.json) | 1 methods — Sorting + Binary Search |
| [public/solutions/validate-binary-search-tree.json](../../public/solutions/validate-binary-search-tree.json) | 1 methods — Recursion |
| [public/solutions/validate-binary-tree-nodes.json](../../public/solutions/validate-binary-tree-nodes.json) | 2 methods — Union-Find, Indegree Counting + BFS |
| [public/solutions/validate-stack-sequences.json](../../public/solutions/validate-stack-sequences.json) | 1 methods — Stack Simulation |
| [public/solutions/verbal-arithmetic-puzzle.json](../../public/solutions/verbal-arithmetic-puzzle.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/verify-preorder-serialization-of-a-binary-tree.json](../../public/solutions/verify-preorder-serialization-of-a-binary-tree.json) | 1 methods — Stack |
| [public/solutions/video-stitching.json](../../public/solutions/video-stitching.json) | 1 methods — Greedy |
| [public/solutions/water-and-jug-problem.json](../../public/solutions/water-and-jug-problem.json) | 1 methods — DFS |
| [public/solutions/wiggle-sort-ii.json](../../public/solutions/wiggle-sort-ii.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/wiggle-subsequence.json](../../public/solutions/wiggle-subsequence.json) | 1 methods — Dynamic Programming |
| [public/solutions/wildcard-matching.json](../../public/solutions/wildcard-matching.json) | 3 methods — Memoization Search, Dynamic Programming, Dynamic Programming |
| [public/solutions/word-break-ii.json](../../public/solutions/word-break-ii.json) | 1 methods — Reference approach |
| [public/solutions/word-break.json](../../public/solutions/word-break.json) | 2 methods — <!-- thinking:start -->, <!-- thinking:start --> |
| [public/solutions/word-ladder.json](../../public/solutions/word-ladder.json) | 2 methods — BFS, Bidirectional BFS |
| [public/solutions/word-search-ii.json](../../public/solutions/word-search-ii.json) | 1 methods — <!-- thinking:start --> |
| [public/solutions/word-search.json](../../public/solutions/word-search.json) | 1 methods — DFS (Backtracking) |
| [public/solutions/xor-queries-of-a-subarray.json](../../public/solutions/xor-queries-of-a-subarray.json) | 1 methods — Prefix XOR |
