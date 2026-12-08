export const arrays = {
  name: "Arrays",
  concepts: [
    "Indexing and boundaries",
    "In-place compaction",
    "Prefix and suffix scans",
    "Matrix traversal",
  ],
  points: [
    "Use [start, end) for slices. Its length is end − start, and an empty slice has equal endpoints.",
    "In-place compaction keeps accepted elements in [0, write). Read each original value before writing a retained value and advancing write.",
    "A prefix array with prefix[0] = 0 gives sum(left, right exclusive) = prefix[right] − prefix[left]. Use a wide accumulator for large totals.",
    "For matrix traversal, update the remaining row and column bounds after each pass. Test a single row and a single column separately.",
  ],
  questions: [
    "Which indices are valid in a zero-length array? How would you test the last element without reading past it?",
    "Trace the write pointer when moving zeros in [0, 1, 0, 2]. Why is the order of surviving values preserved?",
    "Build prefix sums for [4, −2, 7]. Compute the sum of the final two values.",
    "In spiral traversal, when can the top and bottom boundaries refer to the same row?",
  ],
  problems: [
    ["Running Sum of 1d Array", 2],
    ["Range Sum Query - Immutable", 2],
    ["Find Pivot Index", 2],
    ["Product of Array Except Self", 2],
    ["Move Zeroes", 1],
    ["Remove Element", 1],
    ["Remove Duplicates from Sorted Array", 1],
    ["Merge Sorted Array", 1],
    ["Plus One", 0],
    ["Find Numbers with Even Number of Digits", 0],
    ["Spiral Matrix", 3],
    ["Transpose Matrix", 3],
    ["Rotate Image", 3],
  ].map(([title, index]) => ({
    title,
    index,
    url:
      "https://leetcode.com/problems/" +
      title.toLowerCase().replace(/ - /g, " ").replaceAll(" ", "-") +
      "/",
  })),
};
for (const p of arrays.problems) p.concept = arrays.concepts[p.index];
export const oop = {
  name: "Object-oriented programming",
  sources: [
    { title: "Java language concepts", url: "https://dev.java/learn/oop/" },
  ],
  concepts: [
    {
      name: "Encapsulation and invariants",
      points: [
        "Keep state transitions behind methods that can reject invalid changes. For an order, pay() can require an unpaid balance and record the transition atomically.",
      ],
      questions: [
        "Which invariant can a public setPaid(boolean) violate? Design a smaller interface.",
      ],
    },
    {
      name: "Overloading and dynamic dispatch",
      points: [
        "Java selects an overload using declared argument types at compile time. An overridden instance method is selected from the receiver’s runtime class.",
      ],
      questions: [
        "Animal a = new Dog(): compare visit(a) with a.speak() when visit is overloaded and speak is overridden.",
      ],
    },
    {
      name: "Composition and substitution",
      points: [
        "Inject a pricing strategy when pricing rules vary independently of an order. A subtype must preserve the behavioral contract callers rely on.",
      ],
      questions: [
        "How would you add a seasonal discount without subclassing Order? Which tests should every pricing strategy pass?",
      ],
    },
    {"name": "Polymorphic contract tests", "points": ["Define a shared behavioral test suite for interchangeable implementations. Check return values, allowed state transitions and documented error behavior.", "Run the same reservation contract against in-memory and database implementations. A second claim on a booked seat must fail in both, and the original owner must remain unchanged."], "questions": ["Which behavior should callers be able to rely on across both implementations?", "How would you detect a subtype that silently changes the meaning of a failed claim?"]},
  ],
};
export const tracks = {
  "CS fundamentals": [
    "Object-oriented programming",
    "DBMS",
    "Operating systems",
    "Computer networks",
  ],
  "Java backend": ["Java", "Spring Boot", "SQL", "JDBC"],
  "DSA practice": [],
  "System design": ["Low-level design (LLD)", "High-level system design (HLD)"],
  DevOps: ["DevOps and CI/CD", "Observability and reliability","Apache Kafka"],
  Deployment: ["Docker", "Kubernetes", "AWS cloud architecture"],
  "Placement skills": [
    "Quantitative aptitude",
    "Verbal ability",
    "Logical reasoning",
  ],
};
// Accent, surface, visual mark and entry pose are specific to each subject.
export const themes = {
  "Apache Kafka":["#70416f","#fae8f6","⇉","translate(-4px,5px)"],
  DSA: ["#343b92", "#eeeeff", "[ i ]", "translateX(-18px)"],
  Java: ["#842f23", "#fff1bf", "☕", "rotate(-2deg) translateY(8px)"],
  "Spring Boot": ["#345e24", "#f7f6df", "❧", "scale(.96) translateY(6px)"],
  DBMS: ["#04596a", "#dff5f6", "▤", "translateY(14px)"],
  "Operating systems": ["#48394f", "#f1e8f5", "▦", "scaleY(.94)"],
  "Computer networks": ["#104c89", "#e4f1ff", "⇄", "translateX(15px)"],
  "Object-oriented programming": ["#77436d", "#fbeafa", "◇", "rotate(1.4deg)"],
  SQL: ["#765400", "#fff3cd", "Σ", "skewX(-2deg)"],
  JDBC: ["#7c4230", "#ffeadf", "⇌", "skewX(2deg)"],
  Docker: ["#005f86", "#e1f7ff", "▣", "translate(10px,6px)"],
  Kubernetes: ["#303c77", "#e4eaff", "⬡", "rotate(-1.6deg)"],
  "AWS cloud architecture": ["#884500", "#fff0d9", "☁", "translate(-8px,8px)"],
  "DevOps and CI/CD": ["#005d51", "#dbf6ee", "∞", "scaleX(.95)"],
  "Observability and reliability": [
    "#7c2544",
    "#ffe7ef",
    "∿",
    "translateY(-12px)",
  ],
  "Low-level design (LLD)": ["#68523d", "#f7ecdc", "⊞", "scale(.96,.99)"],
  "High-level system design (HLD)": ["#464f28", "#eff3d8", "⌘", "scale(1.025)"],
  "Quantitative aptitude": ["#884020", "#fff1e8", "%", "translate(-8px,-6px)"],
  "Verbal ability": ["#65348b", "#f4eaff", "Aa", "translate(8px,-8px)"],
  "Logical reasoning": ["#394957", "#e8eff4", "∴", "skewY(1deg)"],
};
