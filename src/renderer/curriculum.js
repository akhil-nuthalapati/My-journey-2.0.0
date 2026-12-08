// Each month has a tangible outcome and an editable starting set of topics.
export const months = [
  [
    "SQL & JDBC",
    "Build a transactional Java application tracker.",
    "Schema, keys and constraints|CRUD, NULL and CASE|Joins and aggregation|Subqueries, CTEs and window functions|Indexes and EXPLAIN|ACID, isolation and locks|PreparedStatement and ResultSet|Batching, pooling and rollback",
  ],
  [
    "Java & Spring Boot",
    "Deliver a tested REST API.",
    "OOP and composition|Collections and generics|Exceptions, streams and file I/O|Dependency injection|REST, validation and tests",
  ],
  [
    "Backend delivery",
    "Run the API and PostgreSQL with Compose.",
    "Java concurrency and JVM|JPA and migrations|LLD and Strategy|Dockerfiles and Compose|CI builds",
  ],
  [
    "System design",
    "Explain a design and demonstrate a rollout.",
    "Capacity and data models|Caching and replication|Queues and idempotency|Kubernetes deployments|AWS architecture",
  ],
  [
    "Interview readiness",
    "Finish two scored mock interviews.",
    "Timed coding|SQL and Java drills|Project walkthrough|LLD and HLD rehearsal|Two scored mocks",
  ],
  [
    "Backend depth",
    "Measure an API performance improvement.",
    "Profiling|Query plans|Connection pools|Integration tests",
  ],
  [
    "Docker & CI",
    "Deliver a repeatable release pipeline.",
    "Layers and volumes|Build caching|CI tests|Release checks",
  ],
  [
    "Kubernetes",
    "Deploy and roll back a local service.",
    "Pods and services|Probes|Limits|Rollout and rollback",
  ],
  [
    "AWS",
    "Draw and cost a cloud deployment.",
    "IAM and VPC|EC2 and ECS|S3 and RDS|CloudWatch and budgets",
  ],
  [
    "Distributed systems",
    "Compare two architectures.",
    "Partitioning|Consistency|Backpressure|Observability",
  ],
  [
    "Capstone",
    "Ship and document a backend feature.",
    "Requirements|Implementation|Testing|Architecture review",
  ],
  [
    "Portfolio",
    "Present the project and revise weak topics.",
    "Résumé|Mock interviews|Behavioral stories|Feedback review",
  ],
];
export const patterns =
  "Arrays,Strings,Hash maps,Prefix sums,Two pointers,Sliding windows,Binary search,Linked lists,Stacks and queues,Recursion,Trees,Heaps,Graphs,Greedy,Backtracking,Dynamic programming".split(
    ",",
  );
export const sources = [
  ["SQL", "https://www.postgresql.org/docs/current/queries.html"],
  ["JDBC", "https://jdbc.postgresql.org/documentation/"],
  ["Java", "https://dev.java/learn/"],
  [
    "DSA",
    "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
  ],
  ["Spring Boot", "https://spring.io/guides/gs/rest-service/"],
  ["Docker", "https://docs.docker.com/compose/"],
  ["Kubernetes", "https://kubernetes.io/docs/tutorials/kubernetes-basics/"],
  ["AWS", "https://aws.amazon.com/architecture/well-architected/"],
];
export const dateKey = (d) =>
  [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
export function seed() {
  const tasks = [],
    start = new Date(2026, 11, 6);
  const sql =
    "SQL diagnostic and schema design|Tables and data types|Keys and constraints|INSERT, UPDATE and DELETE|Filtering and sorting|NULL and CASE|Seed a realistic database|Inner and outer joins|GROUP BY and HAVING|Set operations|Subqueries and EXISTS|CTEs|Window functions|Build three reports|Normalization and views|Indexes|Read an EXPLAIN plan|Transactions and ACID|Isolation and locks|Java exceptions and resource cleanup|Connect Java to PostgreSQL|Parameter binding|ResultSet mapping|CRUD with generated keys|Batch updates|DataSource and pooling|Commit and rollback|Integration test a failed transaction|Timed SQL practice|Rebuild from a clean database|Present the project".split(
      "|",
    );
  for (let i = 0; i < 365; i++) {
    let d = new Date(start);
    d.setDate(d.getDate() + i);
    const date = dateKey(d),
      m =
        (d.getFullYear() - 2026) * 12 +
        d.getMonth() -
        11 -
        (d.getDate() < 6 ? 1 : 0);
    const day = d.getDay();
    const add = (title, track, min) =>
      tasks.push({
        id: crypto.randomUUID(),
        date,
        title,
        track,
        min,
        done: false,
      });
    add(
      patterns[
        Math.min(patterns.length - 1, Math.floor(i / 2)) % patterns.length
      ],
      "DSA",
      day === 0 ? 20 : 35,
    );
    if (i < 31)
      add(sql[i], "SQL + JDBC", day === 0 ? 30 : day === 6 ? 120 : 75);
    else {
      tasks[tasks.length - 1].title = patterns[i % patterns.length];
      const topics = months[m][2].split("|");
      add(
        topics[Math.floor((((d.getDate() + 25) % 31) * topics.length) / 31)],
        months[m][0],
        day === 0 ? 30 : 75,
      );
    }
  }
  return { version: 1, tasks, notes: "", bookmarks: [] };
}
