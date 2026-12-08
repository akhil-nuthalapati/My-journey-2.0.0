import addedNotes from "../data/chapter-notes.json";
import supplemental from "../data/chapter-problems.json";
import { patterns } from "./dsa-library.js";
import { arrays } from "./tracks.js";
// Scheduled tasks retain their historical nonnegative pattern indices.
// Independent study uses a chapter ID and then an exact subpattern label.
const inherited = {
  Arrays: [],
  Strings: [],
  "Linked lists": [3],
  "Stacks and queues": [4],
  Trees: [5],
  Heaps: [6],
  Graphs: [7, 8],
  Backtracking: [9],
  Greedy: [10],
  "Dynamic programming": [11],
  "Range queries": [],
  "Bit manipulation": [],
};
export const chapters = Object.entries(inherited).map(([name, units]) => {
  const groups = new Map(),
    lessons = {};
  function add(label, problems) {
    const bucket = groups.get(label) || new Map();
    for (const p of problems)
      if (new URL(p.url).hostname === "leetcode.com")
        bucket.set(p.url, { ...p, concept: label });
    if (bucket.size) groups.set(label, bucket);
  }
  if (name === "Arrays")
    for (const label of arrays.concepts)
      add(
        label,
        arrays.problems.filter((p) => p.concept === label),
      );
  for (const i of units) {
    const unit = patterns[i];
    for (const label of unit.concepts) {
      add(
        label,
        unit.problems.filter((p) => p.concept === label),
      );
      if (unit.lessons?.[label]) lessons[label] = unit.lessons[label];
    }
  }
  for (const [label, problems] of Object.entries(supplemental[name] || {}))
    add(label, problems);
  Object.assign(lessons, addedNotes[name] || {});
  return {
    name,
    concepts: [...groups.keys()],
    problems: [...groups.values()].flatMap((v) => [...v.values()]),
    lessons,
    points: units.flatMap((i) => patterns[i].points),
    questions: units.flatMap((i) => patterns[i].questions),
  };
});
// Enrich the scheduled binary-search view without changing the historical daily seed order.
const binaryLabels = chapters[0].concepts.filter((c) =>
  c.startsWith("Binary search ·"),
);
const binaryUnit = {
  ...patterns[0],
  concepts: [...patterns[0].concepts, ...binaryLabels],
  problems: [
    ...patterns[0].problems,
    ...chapters[0].problems.filter((p) => binaryLabels.includes(p.concept)),
  ],
  lessons: chapters[0].lessons,
};
export const studyUnit = (id) =>
  id < 0 ? chapters[-id - 1] : id === 0 ? binaryUnit : patterns[id];
const arrayLessons = {
  "Two pointers · opposing endpoints": [
    "On sorted inputs, use the sum or ordering invariant to discard a whole set of candidate pairs. For a container, move the shorter wall.",
    "Why does keeping the shorter wall while moving the taller one fail to improve the area?",
  ],
  "Two pointers · read and write": [
    "Keep valid values before write and unread values at or after read. For merging into trailing space, fill from the end.",
    "Which input breaks a forward merge when the source and destination share storage?",
  ],
  "Sliding window · fixed width": [
    "Subtract the departing element and add the new element. For uniqueness, also update a frequency table.",
    "When is a window ready to score, and which frequencies must be removed at zero?",
  ],
  "Sliding window · variable width": [
    "Expand right, then advance left until the constraint is restored. Explain why shrinking is monotone for the chosen input.",
    "What goes wrong with a sum-based shrinking rule when negative values are allowed?",
  ],
  "Prefix sum · frequency map": [
    "Seed zero with frequency one. A prefix sum s ends a target-k interval for each earlier prefix s−k.",
    "Why must you query the table before inserting the current prefix?",
  ],
  "Difference arrays · range updates": [
    "Record a change at the left boundary and its inverse immediately after the right boundary. A prefix scan reconstructs totals.",
    "For inclusive updates [1,3] and [3,4], which boundary events coincide?",
  ],
  "Dutch national flag · three-way partition": [
    "Maintain four regions: smaller, equal, unexamined and larger. When swapping from the high end, re-examine the incoming element.",
    "Trace [2,0,2,1,1,0]. Why can advancing the middle pointer after a high swap skip work?",
  ],
  "Cyclic placement and missing values": [
    "When values identify slots, place each valid value in its home slot. Stop when the destination already holds that value.",
    "How do duplicates and out-of-range values affect the termination proof?",
  ],
  "Kadane and maximum subarray": [
    "Track the best segment ending here and the best anywhere. For signed products track both minimum and maximum endings.",
    "On an all-negative input, which initialization accidentally returns an empty subarray?",
  ],
  "Sorting and merging intervals": [
    "Sort by start and maintain an active interval. Whether touching endpoints overlap depends on the interval convention.",
    "How does the merge condition change for equal endpoints in half-open intervals?",
  ],
  "Prefix and suffix products": [
    "A forward pass records left contributions and a backward pass combines right contributions. The same decomposition supports equilibrium sums.",
    "How does product-except-self handle two zeros without division?",
  ],
  "Binary search · boundaries": [
    "Represent the search interval consistently, and move past mid only when it cannot be an answer.",
    "How do lower_bound and upper_bound differ when the target appears three times?",
  ],
  "Binary search · feasible capacity": [
    "Bound a candidate answer, implement a monotone feasibility test and search for the first feasible value.",
    "Which part of the runtime comes from testing one candidate capacity?",
  ],
  "Quickselect and partial selection": [
    "Partition around a pivot and keep only the side containing the desired rank. A three-way partition handles repeated pivots.",
    "Which pivot choices can cause quadratic work, and how does randomization help?",
  ],
  "Prefix XOR and parity": [
    "An interval XOR is the XOR of its two boundary prefixes. Identical prefixes cancel.",
    "When is the zero prefix required to include an interval starting at index zero?",
  ],
  "Matrix boundaries and traversal": [
    "Keep independent row and column limits. After traversing an edge, shrink its limit before traversing the next edge.",
    "What prevents the final row of a spiral from being emitted twice?",
  ],
};
const arrayChapter = chapters[0];
for (const [name, [point, question]] of Object.entries(arrayLessons))
  arrayChapter.lessons[name] = { points: [point], questions: [question] };
arrays.concepts.forEach((name, i) => {
  arrayChapter.lessons[name] = {
    points: [arrays.points[i]],
    questions: [arrays.questions[i]],
  };
});
