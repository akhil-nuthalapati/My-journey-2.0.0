// Offline editorial study notes and original completion prompts. Source links are further reading.
export const subjects = [
  {
    "name": "SQL",
    "sources": [
      {
        "title": "PostgreSQL SQL language",
        "url": "https://www.postgresql.org/docs/current/sql.html"
      },
      {
        "title": "PostgreSQL query expressions",
        "url": "https://www.postgresql.org/docs/current/queries.html"
      }
    ],
    "concepts": [
      {
        "name": "Schemas, keys and constraints",
        "points": [
          "A primary key identifies a row. Foreign keys constrain references and can define deletion behavior.",
          "Apply NOT NULL, UNIQUE and CHECK at the database boundary so all writers follow the rule.",
          "Worked example — A unique constraint on (application_id, round_no) rejects a second round 1 for the same application, but permits round 1 for a different application."
        ],
        "questions": [
          "Model companies, applications and interviews. Which keys prevent duplicate interview rounds?",
          "Demonstrate a rejected invalid insert and explain the violated constraint.",
          "Choose a deletion policy for company records with active applications.",
          "Which of your rules could fail if enforced only in the user interface?"
        ]
      },
      {
        "name": "CRUD, filtering and NULL",
        "points": [
          "Specify inserted columns explicitly and verify the WHERE condition before updating.",
          "A comparison with NULL yields unknown. IS NULL tests missingness and COALESCE supplies a fallback.",
          "Worked example — With scores NULL, 0 and 5, WHERE score <> 0 returns only 5. To include unknown scores, also test score IS NULL."
        ],
        "questions": [
          "Return pending applications whose interview date is missing.",
          "Write an UPDATE that changes exactly one application and reports its new stage.",
          "Predict COUNT(score) and COUNT(*) for those three rows.",
          "How would you update only applications still in the expected previous stage?"
        ]
      },
      {
        "name": "Joins and cardinality",
        "points": [
          "An inner join keeps matching pairs. A left join also preserves unmatched left rows.",
          "Joining two one-to-many relationships can multiply rows before aggregation.",
          "Worked example — One company with two applications and three contacts produces six rows if both child tables join directly to the company."
        ],
        "questions": [
          "List every company and its application count, including zero.",
          "Why does filtering the right table in WHERE sometimes remove unmatched rows?",
          "Rewrite the count using independently grouped children.",
          "What changes if an application has no company reference?"
        ]
      },
      {
        "name": "Grouping and aggregates",
        "points": [
          "WHERE filters input rows and HAVING filters completed groups.",
          "COUNT(column) ignores NULL while COUNT(*) includes every input row.",
          "Worked example — For groups with 1/2 and 9/10 successes, the pooled rate is 10/12. Averaging 50% and 90% gives a different statistic."
        ],
        "questions": [
          "Find companies with at least three applications this quarter.",
          "Which aggregation returns a weighted success rate across teams?",
          "Write SQL for the pooled rate without integer truncation.",
          "How would you avoid division by zero for a group with no attempts?"
        ]
      },
      {
        "name": "Subqueries, CTEs and set operations",
        "points": [
          "EXISTS tests whether a related row exists. A CTE names a query stage for reuse or readability.",
          "UNION removes duplicate result rows. UNION ALL retains every row.",
          "Worked example — A NOT IN list containing NULL can make an otherwise unmatched comparison unknown. A correlated NOT EXISTS tests matching rows explicitly."
        ],
        "questions": [
          "Find applicants with no interviews using NOT EXISTS.",
          "Combine two historical feeds and explain when removing duplicates changes the result.",
          "Show the result of 2 NOT IN (1, NULL).",
          "Use a CTE to isolate candidates before aggregating their interviews."
        ]
      },
      {
        "name": "Window functions",
        "points": [
          "PARTITION BY defines the group for a window calculation while each input row remains visible.",
          "Use an explicit tie breaker for deterministic rankings. Specify a frame for cumulative or moving calculations.",
          "Worked example — Given dates 1 Jan, 1 Jan and 2 Jan, RANK over date produces 1, 1 and 3. DENSE_RANK produces 1, 1 and 2."
        ],
        "questions": [
          "Return the latest stage per application, including a stable tie breaker.",
          "Calculate a running application count by company and date.",
          "Which function would return exactly one record per group?",
          "Choose a frame for summing the current and preceding two rows."
        ]
      },
      {
        "name": "Indexes and execution plans",
        "points": [
          "A selective index can reduce scanned rows but adds write and storage costs.",
          "EXPLAIN shows estimated work. EXPLAIN ANALYZE runs the statement and measures it.",
          "Worked example — For 100,000 applications, fetching one by primary key and fetching 95% by status favor different access paths."
        ],
        "questions": [
          "Choose an index for filtering by company and ordering by date.",
          "Explain why a sequential scan can be faster for a small table.",
          "Compare estimated rows with actual rows on a real query plan.",
          "Why might an index on (tenant_id, created_at) help a tenant-specific date range?"
        ]
      },
      {
        "name": "Views and materialized results",
        "points": [
          "An ordinary view stores a query definition; PostgreSQL materialized views persist query output until refreshed.",
          "A summary that may lag until midnight is a candidate for a scheduled refresh."
        ],
        "questions": [
          "When would a stale count mislead a recruiter?",
          "How would you check whether refreshing the summary is cheaper than computing it on demand?",
          "Compare a normal view with a stored summary table."
        ]
      },
      {
        "name": "UPSERT and conflict handling",
        "points": [
          "A unique constraint supplies the identity rule for ON CONFLICT.",
          "Importing repeated (provider, external_id) records can update only the newer payload when timestamps differ."
        ],
        "questions": [
          "Write an idempotent import with a composite conflict target.",
          "What outcome should two concurrent imports produce?",
          "When should a duplicate produce an error instead?"
        ]
      },
      {
        "name": "Time ranges and date arithmetic",
        "points": [
          "Half-open time intervals include the start and exclude the end; adjacent windows then share no row.",
          "For a December report query from 1 Dec inclusive through 1 Jan exclusive in the intended reporting zone."
        ],
        "questions": [
          "How would you include events at 23:59:59.999?",
          "Which time zone determines the calendar date for a cross-region team?",
          "Test adjacent windows with a boundary event."
        ]
      },
      {
        "name": "Recursive queries and hierarchies",
        "points": [
          "A recursive CTE has a seed query and a recursive step.",
          "In a team hierarchy, start with a manager, then repeatedly join employees whose manager appears in the previous level."
        ],
        "questions": [
          "Include each employee's depth in the query.",
          "What happens if someone is recorded as their own manager?",
          "How would you prevent revisiting nodes?"
        ]
      },
      {
        "name": "Finding gaps between events",
        "points": [
          "Pair each event with LAG(event_time) partitioned by application_id and ordered by event_time, event_id. A deterministic tie-breaker matters when events share a timestamp.",
          "For events at 09:00, 09:04 and 09:19, the gaps are NULL, four minutes and fifteen minutes. Compute these in a subquery before filtering for gaps above ten minutes."
        ],
        "questions": [
          "Why would filtering rows before computing LAG change the answer?",
          "How would you find the first event following each gap longer than one day?"
        ]
      }
    ]
  },
  {
    "name": "JDBC",
    "sources": [
      {
        "title": "PostgreSQL JDBC driver",
        "url": "https://jdbc.postgresql.org/documentation/"
      },
      {
        "title": "Oracle JDBC Basics",
        "url": "https://docs.oracle.com/javase/tutorial/jdbc/basics/index.html"
      }
    ],
    "concepts": [
      {
        "name": "Connecting and resource ownership",
        "points": [
          "A DataSource supplies connections. A pool lends an existing connection and expects prompt return.",
          "Use try-with-resources for Connection, PreparedStatement and ResultSet in their ownership scope.",
          "Worked example — A pool with ten connections can stall on request eleven if previous requests never close their borrowed connections."
        ],
        "questions": [
          "Sketch the lifetime of a connection during one request.",
          "What symptoms would a connection leak cause under load?",
          "Show where try-with-resources should begin and end for a single-row lookup.",
          "Is it safe to return a live ResultSet after returning its connection to a pool?"
        ]
      },
      {
        "name": "Parameter binding and execution",
        "points": [
          "PreparedStatement binds typed values at numbered placeholders starting at one.",
          "Use executeQuery for rows and executeUpdate for a modification count. Dynamic column names require a fixed allowlist.",
          "Worked example — SELECT id FROM application WHERE company_id = ? binds a value with setLong(1, companyId). Binding 'created_at' to ORDER BY ? does not select a column."
        ],
        "questions": [
          "Implement an application search by company and stage with two bound values.",
          "How do you distinguish a successful UPDATE from a missing record?",
          "Why does counting placeholders from zero fail?",
          "Which JDBC method would you call for SELECT COUNT(*)?"
        ]
      },
      {
        "name": "Mapping rows and generated keys",
        "points": [
          "Call next() before reading the first row. Define how nullable SQL values map to Java fields.",
          "Request generated keys on statement creation or use PostgreSQL RETURNING.",
          "Worked example — Reading SQL NULL with getInt returns zero. Calling wasNull immediately afterward distinguishes it from a stored zero."
        ],
        "questions": [
          "Map a nullable interview score without converting missing values to zero.",
          "Insert an application and return its database-generated identifier.",
          "How would you represent an optional score in a DTO?",
          "How do you map an empty result differently from an existing row with nullable fields?"
        ]
      },
      {
        "name": "Transactions and failures",
        "points": [
          "Turn off auto-commit for an atomic multi-statement operation on one connection.",
          "Roll back the entire operation on failure. Preserve the exception cause and use SQLState to classify errors.",
          "Worked example — If the audit insert fails after an application update, roll back both on the same connection before it is returned."
        ],
        "questions": [
          "Insert a stage change and its audit entry together. How would you prove both roll back?",
          "Where should retries occur when the database aborts a transaction?",
          "How would you test rollback with a failing constraint?",
          "What goes wrong if the second DAO opens its own connection?"
        ]
      },
      {
        "name": "Batching, fetching and integration tests",
        "points": [
          "Batch repeated writes to reduce client/server round trips. Decide how failures affect the transaction.",
          "Test against PostgreSQL for behavior that depends on the driver, isolation level or SQL dialect.",
          "Worked example — Import 1,000 records in batches of 100 within one transaction if the whole file must succeed together."
        ],
        "questions": [
          "Design a batch import that leaves no partial run after a duplicate key.",
          "Write tests for missing rows, null values and a failed multi-step update.",
          "What does reducing batch size change about memory and round trips?",
          "How would you identify a bad input without silently committing the preceding batches?"
        ]
      },
      {
        "name": "Timeouts and cancellation",
        "points": [
          "A connection acquisition timeout, query timeout and request deadline cover different waits.",
          "A request timing out while the database is committing can leave the client uncertain about the outcome."
        ],
        "questions": [
          "How would you investigate a request waiting for a pooled connection?",
          "Which timeout would you use for a long-running SELECT?",
          "How should a client reconcile an uncertain commit?"
        ]
      },
      {
        "name": "Isolation and savepoints",
        "points": [
          "Set the intended isolation on the borrowed connection before the unit of work begins.",
          "Rolling back to a savepoint can discard part of a transaction while preserving earlier successful operations."
        ],
        "questions": [
          "Design an import that retains good optional rows and reports failures.",
          "When must the whole transaction still be rolled back?",
          "What connection state must be predictable for the next borrower?"
        ]
      },
      {
        "name": "Driver type conversions",
        "points": [
          "Choose Java types that preserve database semantics: BigDecimal for exact decimal amounts and appropriate java.time types for date/time fields.",
          "An amount 19.99 represented as binary floating point may introduce a rounding discrepancy in aggregated totals."
        ],
        "questions": [
          "How would you round a currency calculation consistently?",
          "Which data type fits an interview scheduled for a local calendar date?",
          "How would you integration-test mapping a nullable timestamp?"
        ]
      },
      {
        "name": "Pool saturation under load",
        "points": [
          "A caller holds a pooled connection until close returns it to the pool. A slow HTTP request inside a transaction can exhaust connections even when SQL statements execute quickly.",
          "With ten connections each held for 500 ms, the ideal pool-bound throughput is about twenty requests per second. Measure acquisition wait separately from SQL execution time."
        ],
        "questions": [
          "Which measurements distinguish a pool leak from long transaction hold times?",
          "How would you restructure remote calls while preserving atomic database writes?"
        ]
      }
    ]
  },
  {
    "name": "Java",
    "sources": [
      {
        "title": "Dev.java learning paths",
        "url": "https://dev.java/learn/"
      },
      {
        "title": "Java collections framework",
        "url": "https://dev.java/learn/api/collections-framework/"
      }
    ],
    "concepts": [
      {
        "name": "OOP, interfaces and composition",
        "points": [
          "Encapsulate state changes behind operations that preserve invariants.",
          "Program against a small interface when callers need multiple implementations.",
          "Worked example — An Application can expose advanceToInterview() and reject that call after withdrawal. A service supplies an EmailSender implementation through its constructor."
        ],
        "questions": [
          "Model valid application-stage transitions without exposing setters.",
          "Replace a notification implementation without changing the service that calls it.",
          "How would an interface-based sender simplify a unit test?",
          "Which fields should participate in equality for a persistent entity?"
        ]
      },
      {
        "name": "Generics, collections and equality",
        "points": [
          "Choose List for order, Set for uniqueness and Map for keyed lookup.",
          "Equal objects must have equal hash codes. Mutating fields used by a key can break lookup.",
          "Worked example — A mutable key whose hash depends on its company name can become unreachable in a HashMap after that name changes."
        ],
        "questions": [
          "Design a map key for a company and role pair.",
          "Explain why List<Integer> cannot be assigned to List<Number>.",
          "Show an immutable key implementation using a record.",
          "When would a TreeMap be more useful than a HashMap?"
        ]
      },
      {
        "name": "Exceptions and resource cleanup",
        "points": [
          "Use specific exception types at boundaries and keep causes when translating them.",
          "Try-with-resources closes resources in reverse opening order, including on exceptional exits.",
          "Worked example — When read() throws and close() also throws during try-with-resources, the read failure is primary and the close failure is suppressed."
        ],
        "questions": [
          "When would you choose a checked exception for a repository method?",
          "What happens if both the method body and close() throw?",
          "How do you retrieve suppressed exceptions?",
          "Why should logging include the underlying cause when translating errors?"
        ]
      },
      {
        "name": "I/O and streams",
        "points": [
          "Use Path and Files for filesystem operations and choose an explicit text charset.",
          "Stream pipelines defer intermediate operations until a terminal operation. Close streams backed by files.",
          "Worked example — Files.lines(path) returns a lazy stream; consume it within try-with-resources so the file closes even when parsing fails."
        ],
        "questions": [
          "Count records in a large UTF-8 file with bounded memory.",
          "Explain map versus flatMap when a record has multiple tags.",
          "When is readAllLines reasonable and when is it risky?",
          "How would you handle one malformed line while reporting its line number?"
        ]
      },
      {
        "name": "Concurrency and coordination",
        "points": [
          "A read-modify-write sequence can race even when individual reads are visible.",
          "Protect shared invariants via synchronization, atomic operations or ownership. Shut down executors deliberately.",
          "Worked example — Two threads each read counter=7 and both write 8. The result lost one increment even if the field was volatile."
        ],
        "questions": [
          "Why does volatile alone fail to make counter++ atomic?",
          "Design a concurrent task queue and explain its shutdown behavior.",
          "How can AtomicInteger solve the increment case?",
          "Why does an invariant across two independent counters need a different design?"
        ]
      },
      {
        "name": "JVM and diagnostics",
        "points": [
          "Each thread has stack frames while objects can outlive a method on the heap.",
          "Use thread dumps for blocked workers and allocation or GC evidence for memory problems.",
          "Worked example — If a heap dump shows an unbounded static map retaining old sessions, reducing temporary string allocations will not remove that retained set."
        ],
        "questions": [
          "A service stalls with low CPU usage. Which observation would you collect first?",
          "How can retaining a collection cause memory growth even with garbage collection?",
          "Which GC evidence suggests growing live data?",
          "How would you verify a retention fix under a repeatable load?"
        ]
      },
      {
        "name": "Immutability and records",
        "points": [
          "A record has final component references but a component can refer to a mutable object.",
          "For a read-only list of tags, copy incoming elements into an unmodifiable collection and consider the mutability of each element."
        ],
        "questions": [
          "Is a record with an ArrayList component deeply immutable?",
          "How do defensive copies protect a constructor invariant?",
          "When is a builder clearer than a record constructor?"
        ]
      },
      {
        "name": "Ordering and comparators",
        "points": [
          "A comparator defines a consistent ordering. A secondary key makes ties predictable.",
          "Sort by interview time then application ID so rows sharing a time still receive a deterministic order."
        ],
        "questions": [
          "How would you define null ordering explicitly?",
          "Why is subtracting two ints risky in a comparator?",
          "When does comparator equality affect a TreeSet?"
        ]
      },
      {
        "name": "Executors and task cancellation",
        "points": [
          "Separate scheduling policy from the work performed by a task.",
          "If a fixed pool has four workers but its queue grows indefinitely, accepted work can outlive request deadlines."
        ],
        "questions": [
          "When would you choose a bounded queue?",
          "Which part of a blocking task should respond to interruption?",
          "How would you stop accepting work while allowing active tasks to finish?"
        ]
      },
      {
        "name": "Testing equality and boundaries",
        "points": [
          "Test invariants across empty, singleton, duplicate and exceptional inputs.",
          "If equality uses company and role, two equivalent keys must have the same hash even when they are distinct instances."
        ],
        "questions": [
          "Write three tests for equals and hashCode.",
          "How would you test deterministic handling of equal timestamps?",
          "Which test should prove malformed input preserves the previous state?"
        ]
      },
      {
        "name": "Ownership of mutable collections",
        "points": [
          "A final reference prevents reassignment but does not freeze its contents. List.copyOf snapshots the list structure while retaining references to its elements.",
          "Build a snapshot of a list of mutable tasks. Rename a task through the original reference and observe the change in the snapshot. Replace the task with an immutable value and repeat."
        ],
        "questions": [
          "Which changes can still be observed through an unmodifiable view?",
          "When would copying just the list container be sufficient?"
        ]
      }
    ]
  },
  {
    "name": "Spring Boot",
    "sources": [
      {
        "title": "Spring REST service guide",
        "url": "https://spring.io/guides/gs/rest-service/"
      },
      {
        "title": "Spring Boot testing",
        "url": "https://docs.spring.io/spring-boot/reference/testing/index.html"
      },
      {
        "title": "Spring Data JPA transactions",
        "url": "https://docs.spring.io/spring-data/jpa/reference/jpa/transactions.html"
      }
    ],
    "concepts": [
      {
        "name": "Beans, injection and configuration",
        "points": [
          "Constructor injection makes dependencies explicit and allows ordinary unit tests.",
          "Bind configuration outside business logic and select environment-specific settings using profiles.",
          "Worked example — A controller receives an ApplicationService constructor argument. A test passes a fake service without booting the whole application."
        ],
        "questions": [
          "Create a service that can switch between a test repository and a database-backed one.",
          "Where would you supply a production database URL?",
          "How would you validate a missing configuration setting on startup?",
          "What happens if two beans satisfy the same dependency?"
        ]
      },
      {
        "name": "HTTP controllers, DTOs and validation",
        "points": [
          "A controller translates request data into an operation; a service owns the business rule.",
          "Validate DTOs at the boundary and return consistent error bodies and status codes.",
          "Worked example — Submitting a blank company can return a validation error before calling the service. A duplicate application can return a conflict after checking stored state."
        ],
        "questions": [
          "Design POST /applications with success, invalid input and duplicate responses.",
          "How would you give clients a useful field-level error?",
          "Which HTTP method and status fit a successful create?",
          "How would you avoid including internal SQL errors in the response?"
        ]
      },
      {
        "name": "Persistence and transactions",
        "points": [
          "Use a repository for data access and keep a transaction around the service operation that must be atomic.",
          "Lazy loading during iteration can cause an extra query per row. Measure SQL before choosing a fetch strategy.",
          "Worked example — Fetching 20 applications and then lazily reading each company's name can generate 21 queries. A projection can fetch the required fields together."
        ],
        "questions": [
          "Show a two-table operation that needs one service-level transaction.",
          "Diagnose a list endpoint that runs 101 queries for 100 rows.",
          "When could an eager collection fetch make a paginated list incorrect or expensive?",
          "How would you measure the difference after changing the fetch strategy?"
        ]
      },
      {
        "name": "Pagination and schema changes",
        "points": [
          "A stable sort with a unique tie breaker avoids ambiguity across pages.",
          "Version schema migrations so a fresh database and an existing installation reach the same schema.",
          "Worked example — Ordering by created_at and id gives tied timestamps a stable order. A cursor carries both values to locate the next page."
        ],
        "questions": [
          "Design a paginated endpoint for applications sorted by date.",
          "How could you add a required column while old records still exist?",
          "How can new rows affect offset pagination?",
          "Plan an expand, backfill and constrain migration for a required owner_id."
        ]
      },
      {
        "name": "Testing and observability",
        "points": [
          "Use fast service tests for business rules, MVC slice tests for HTTP behavior and database integration tests for persistence.",
          "Record request identifiers and durations so slow calls can be correlated with database activity.",
          "Worked example — A service unit test proves a duplicate is rejected; an integration test proves the unique constraint rejects simultaneous inserts."
        ],
        "questions": [
          "What would a controller slice test miss about transaction rollback?",
          "Outline three tests for creating an application and one metric to monitor.",
          "Which test should check JSON field names?",
          "Which one should exercise actual PostgreSQL isolation behavior?"
        ]
      },
      {
        "name": "Schema migrations and deployment order",
        "points": [
          "Apply a versioned migration once and verify the schema expected by the running code.",
          "When renaming a column, deploy an additive change before removing a field still used by older application versions."
        ],
        "questions": [
          "What happens if old and new instances run together?",
          "How would you backfill existing nulls in batches?",
          "What would you verify before dropping the old column?"
        ]
      },
      {
        "name": "HTTP retry and idempotency",
        "points": [
          "Define what makes a create request unique when clients retry after a timeout.",
          "Recording a request key and result in one transaction can let a retried submission return its existing application ID."
        ],
        "questions": [
          "How should a repeated key with different input be handled?",
          "Which race requires an actual unique constraint?",
          "How would you test a lost response followed by a retry?"
        ]
      },
      {
        "name": "Health, metrics and graceful shutdown",
        "points": [
          "A readiness check answers whether this instance can serve traffic; a liveness check helps determine whether it should restart.",
          "Withdraw an instance from traffic before draining active requests during release."
        ],
        "questions": [
          "Should a temporary downstream outage always restart every instance?",
          "Which metrics distinguish slow database calls from slow serialization?",
          "How would you test the last active request during shutdown?"
        ]
      },
      {
        "name": "Conflicting writes in a booking service",
        "points": [
          "Test the race using two separate database connections and a synchronization barrier. A read followed by an unconditional update allows both callers to report success.",
          "Make the claim conditional with UPDATE ... WHERE owner_id IS NULL. Map one affected row to success and zero to a conflict. Run the race repeatedly and assert exactly one successful claim."
        ],
        "questions": [
          "Why is a single-threaded service test inadequate?",
          "When should a duplicate request return its prior result instead of reporting a conflict?"
        ]
      }
    ]
  },
  {
    "name": "DBMS",
    "sources": [
      {
        "title": "PostgreSQL concurrency control",
        "url": "https://www.postgresql.org/docs/current/mvcc.html"
      },
      {
        "title": "PostgreSQL indexes",
        "url": "https://www.postgresql.org/docs/current/indexes.html"
      }
    ],
    "concepts": [
      {
        "name": "Normalization and dependencies",
        "points": [
          "A functional dependency identifies attributes determined by a key.",
          "Split independently changing facts into separate relations to reduce update anomalies.",
          "Worked example — Company name and address repeated on five application rows require five edits whenever the company moves. Store those facts once behind company_id."
        ],
        "questions": [
          "Normalize a table repeating company addresses on every application.",
          "When might deliberately duplicating data improve a read workload?",
          "Which partial dependency can appear in a table with a composite key?",
          "Identify a transitive dependency in an interview scheduling schema."
        ]
      },
      {
        "name": "ACID and isolation",
        "points": [
          "Atomicity concerns partial effects; durability concerns committed effects surviving a crash.",
          "Isolation levels govern which concurrent effects are observable. Serializable work may require a retry.",
          "Worked example — If two people each see the other on call and both withdraw concurrently, separate row updates can still violate the shared requirement."
        ],
        "questions": [
          "Describe an interleaving where two transactions violate a cross-row invariant.",
          "Which observations can change between statements at Read Committed?",
          "Which isolation setting or locking strategy would you evaluate?",
          "Why must a serializable retry repeat the entire decision?"
        ]
      },
      {
        "name": "Locks, MVCC and contention",
        "points": [
          "MVCC lets a reader see a version appropriate to its snapshot.",
          "Conflicting updates can wait or deadlock. Consistent lock ordering reduces deadlock risk.",
          "Worked example — Transaction A holds row 1 and asks for row 2. Transaction B holds row 2 and asks for row 1. The database must break this wait cycle."
        ],
        "questions": [
          "Trace two sessions updating the same row.",
          "How can transactions updating two rows in opposite orders deadlock?",
          "Diagram the waits-for graph.",
          "How could an application retry a deadlock victim safely?"
        ]
      },
      {
        "name": "Storage, indexing and recovery",
        "points": [
          "B-tree indexes support ordered lookup and range access; key order matters for composite indexes.",
          "A write-ahead log records changes before affected data pages are persisted.",
          "Worked example — A B-tree on (company_id, posted_at) can narrow to one company then scan a date range within it."
        ],
        "questions": [
          "Select a composite index for tenant-scoped chronological queries.",
          "Explain how a committed update can survive when its data page is still dirty.",
          "Why do many secondary indexes increase insert cost?",
          "What must be durable before the database confirms a durable commit?"
        ]
      },
      {
        "name": "Physical joins and statistics",
        "points": [
          "A nested-loop join can be effective for a small outer input and indexed inner lookups.",
          "A hash join builds a lookup table for equality matches. Available memory and input size influence cost."
        ],
        "questions": [
          "Why can inaccurate row estimates select a poor join plan?",
          "Which join approach benefits from presorted inputs?",
          "What would you compare before and after refreshing statistics?"
        ]
      },
      {
        "name": "Replication and read consistency",
        "points": [
          "Replicas can serve reads, but asynchronous replay can lag behind the writer.",
          "After creating a task, a read directed immediately to a lagging replica might not find it."
        ],
        "questions": [
          "How could a client receive read-your-writes behavior?",
          "What metric would reveal excessive replica lag?",
          "How does failover affect the meaning of an acknowledged write?"
        ]
      },
      {
        "name": "Partitioning and retention",
        "points": [
          "Partition pruning avoids scanning irrelevant partitions when predicates match partition boundaries.",
          "Monthly partitions can simplify retiring old audit data by removing whole partitions."
        ],
        "questions": [
          "Which date predicate enables pruning for an audit query?",
          "How would you detect an unbalanced partition?",
          "Which costs remain even after splitting one table?"
        ]
      },
      {
        "name": "Selectivity lab with skewed data",
        "points": [
          "Populate a local table with 99,000 archived rows and 1,000 active rows. Refresh statistics and compare the plans for each equality predicate before and after adding an index.",
          "Compare estimated rows, actual rows, and buffers read. A sequential scan for the common value can be reasonable because retrieving most heap pages through an index may cost more."
        ],
        "questions": [
          "How would a stale histogram distort the plan for active rows?",
          "How does adding a selective tenant predicate change your candidate index?"
        ]
      }
    ]
  },
  {
    "name": "Operating systems",
    "sources": [
      {
        "title": "Operating Systems: Three Easy Pieces",
        "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/"
      }
    ],
    "concepts": [
      {
        "name": "Processes, threads and scheduling",
        "points": [
          "Threads share a process address space but have separate stacks and execution state.",
          "CPU scheduling balances throughput, latency and fairness; blocking I/O lets another runnable thread proceed.",
          "Worked example — With two cores and eight busy workers, only two workers execute simultaneously; frequent switching adds overhead."
        ],
        "questions": [
          "Which resources do two threads share?",
          "Why can adding worker threads slow a CPU-bound service?",
          "For a mostly I/O-bound service, why might a larger worker pool help?",
          "What state must be saved across a context switch?"
        ]
      },
      {
        "name": "Virtual memory and paging",
        "points": [
          "Virtual addresses are translated using page tables and cached translations.",
          "A page fault transfers control to the OS. It need not cause disk I/O.",
          "Worked example — Touching a newly allocated zero-filled page may fault even though its contents need no disk read."
        ],
        "questions": [
          "Trace a first access to a newly allocated virtual page.",
          "What changes when a workload's active pages exceed available RAM?",
          "What does a TLB cache?",
          "Which measurements help distinguish normal minor faults from sustained paging pressure?"
        ]
      },
      {
        "name": "Synchronization and deadlock",
        "points": [
          "A lock protects a critical section and its invariant.",
          "A circular wait can persist when tasks each hold a resource required by the next.",
          "Worked example — Transfer code locks the lower account ID first in every thread; the two-account circular wait disappears."
        ],
        "questions": [
          "Use a lock order to prevent a two-account transfer deadlock.",
          "How would you distinguish a blocked thread from a busy loop?",
          "Does eliminating a deadlock prove that starvation is impossible?",
          "What evidence in a thread dump suggests lock contention?"
        ]
      },
      {
        "name": "Files, caching and durability",
        "points": [
          "A file descriptor identifies an open file in a process.",
          "Buffered writes can return before durable storage has accepted the data.",
          "Worked example — After writing buffered data, an application can request a filesystem sync when durable completion matters."
        ],
        "questions": [
          "Why can a successful write still be lost after a power failure?",
          "Explain what an application should do when a file descriptor is exhausted.",
          "Which side effects can remain if a process crashes midway through a file replacement?",
          "What would you inspect if the OS reports too many open files?"
        ]
      },
      {
        "name": "System calls and context switches",
        "points": [
          "A system call crosses into privileged kernel code. It can return to the same thread without a scheduler switch.",
          "A blocking read can yield the CPU until data arrives."
        ],
        "questions": [
          "Trace a read from user code to kernel and back.",
          "What is saved during a thread switch?",
          "Why might batching small writes improve throughput?"
        ]
      },
      {
        "name": "Caching and locality",
        "points": [
          "Temporal locality reuses recently touched data; spatial locality accesses nearby data.",
          "Sequential file reads can benefit from read-ahead while a random scan may defeat it."
        ],
        "questions": [
          "Which workload benefits most from a larger cache?",
          "What is the trade-off of aggressive read-ahead?",
          "How would you compare cold-cache and warm-cache runs?"
        ]
      },
      {
        "name": "Paging pressure versus CPU saturation",
        "points": [
          "A rising run queue suggests runnable work waiting for CPU. Frequent major page faults plus storage reads can indicate that the working set exceeds available memory.",
          "Compare two local runs on identical input, one with generous memory and one with a constrained heap and memory limit. Record wall time, CPU time, major faults and process exit status."
        ],
        "questions": [
          "Which observations distinguish time spent faulting pages from time spent computing?",
          "How could a larger application heap make total system performance worse?"
        ]
      }
    ]
  },
  {
    "name": "Computer networks",
    "sources": [
      {
        "title": "Stanford CS144",
        "url": "https://web.stanford.edu/class/cs144/"
      },
      {
        "title": "HTTP semantics (RFC 9110)",
        "url": "https://www.rfc-editor.org/rfc/rfc9110.html"
      }
    ],
    "concepts": [
      {
        "name": "IP, routing and DNS",
        "points": [
          "DNS returns records for names and caches results according to their lifetime.",
          "Routers forward IP packets toward the destination using routing entries.",
          "Worked example — A cached DNS record with time remaining may keep pointing at the old server after the authoritative record changes."
        ],
        "questions": [
          "Trace a request from an application hostname to an IP destination.",
          "Why might two clients get different answers for one hostname?",
          "Which device forwards the packet beyond the local subnet?",
          "What happens when a DNS answer outlives a service migration?"
        ]
      },
      {
        "name": "TCP, UDP and flow control",
        "points": [
          "TCP exposes an ordered byte stream and retransmits missing data.",
          "UDP preserves datagram boundaries; applications decide how to handle loss and ordering.",
          "Worked example — A TCP sender can write two messages while the receiver reads one combined chunk. A length prefix lets the receiver recover the boundary."
        ],
        "questions": [
          "Why must an application frame messages over TCP?",
          "When is a delayed retransmission less useful than tolerating loss?",
          "Why does TCP flow control protect a slow receiver?",
          "Which application checks might a UDP game protocol add?"
        ]
      },
      {
        "name": "HTTP and TLS",
        "points": [
          "HTTP methods and status codes express operation semantics independently of the transport connection.",
          "TLS protects traffic in transit and validates the server identity through certificate checks.",
          "Worked example — An HTTPS request exchanges transport and TLS messages before sending its HTTP message on a new connection. Reusing the connection can avoid setup work."
        ],
        "questions": [
          "Explain what happens between entering an HTTPS URL and receiving JSON.",
          "Which request can a client retry automatically after a lost response, and why?",
          "Why might replaying a payment POST produce a duplicate?",
          "Which headers or status codes can help explain a stale cached page?"
        ]
      },
      {
        "name": "Latency, bandwidth and connection reuse",
        "points": [
          "Round-trip delay and transfer rate contribute differently to total response time.",
          "A series of tiny sequential requests can spend more time waiting on round trips than transferring payloads."
        ],
        "questions": [
          "Why may doubling bandwidth barely improve ten sequential tiny requests?",
          "What can connection reuse save?",
          "When could batching increase perceived latency?"
        ]
      },
      {
        "name": "Caching and conditional requests",
        "points": [
          "An ETag identifies a representation for cache validation.",
          "A client can send If-None-Match; a matching representation can lead to a 304 response and reuse of the cached body."
        ],
        "questions": [
          "When should a server send a new ETag?",
          "How can a shared cache mishandle personalized data?",
          "Distinguish freshness lifetime from revalidation."
        ]
      },
      {
        "name": "Request deadlines across hops",
        "points": [
          "A caller's deadline covers connection acquisition, connection setup, network transit and server work. Retries consume the same end-to-end budget.",
          "With a 900 ms deadline, a first attempt taking 480 ms and an 80 ms backoff leave at most 340 ms. Reserve time for response delivery before issuing another attempt."
        ],
        "questions": [
          "Which measurements separate DNS delay from slow server processing?",
          "What should a downstream service receive when only 120 ms of the deadline remains?"
        ]
      }
    ]
  },
  {
    "name": "Quantitative aptitude",
    "sources": [
      {
        "title": "ETS quantitative reasoning",
        "url": "https://www.ets.org/gre/test-takers/general-test/prepare/content/quantitative-reasoning.html"
      },
      {
        "title": "TCS NQT hiring assessment",
        "url": "https://www.tcs.com/careers/india/tcs-all-india-nqt-hiring"
      }
    ],
    "concepts": [
      {
        "name": "Percentages, ratios and averages",
        "points": [
          "Each percentage change applies to its current base.",
          "Combine group averages using group sizes as weights.",
          "Worked example — ₹100 increased by 20% becomes ₹120; a 20% decrease then gives ₹96. Apply each change to its own base."
        ],
        "questions": [
          "A price rises by 20% and falls by 20%. What is the net change?",
          "Groups of 10 and 30 score averages of 80 and 60. Find the combined average.",
          "What increase restores ₹96 to ₹100?",
          "An item costs ₹800 after a 20% discount. What was its original price?"
        ]
      },
      {
        "name": "Rates, work and travel",
        "points": [
          "Express work per unit time before adding independent rates.",
          "For journeys, divide total distance by total time to obtain average speed.",
          "Worked example — At 1/6 and 1/3 job per hour, combined work is 1/2 job per hour, so completion takes two hours."
        ],
        "questions": [
          "One worker finishes in 6 hours and another in 3. How long together?",
          "Find the average speed for equal distances traveled at 30 and 60 km/h.",
          "How long if the faster worker leaves after the first hour?",
          "What does the answer assume about interference between workers?"
        ]
      },
      {
        "name": "Counting and probability",
        "points": [
          "Define the sample space before applying a probability formula.",
          "Without replacement, the chance on the second draw depends on the first draw.",
          "Worked example — P(two green) = (3/5)(2/4) = 3/10. The second denominator shrinks because the first ball stays out."
        ],
        "questions": [
          "Draw two balls from three green and two white without replacement. What is P(both green)?",
          "In how many ways can three distinct reviewers be chosen from seven?",
          "Compute the chance of at least one white ball.",
          "How would replacement change the first result?"
        ]
      },
      {
        "name": "Data interpretation",
        "points": [
          "Check units, denominators and time intervals before comparing series.",
          "Distinguish a percentage-point difference from a relative percentage change.",
          "Worked example — Passing 18/24 gives 75%; passing 7/10 gives 70%. Combined performance is 25/34, about 73.5%."
        ],
        "questions": [
          "A success rate changes from 40% to 50%. Report both measures of change.",
          "A team finishes 18 of 24 tasks and another 7 of 10. Which has the higher rate?",
          "What misleading result could come from summing two percentages?",
          "How would missing candidate counts limit a comparison?"
        ]
      },
      {
        "name": "Interest, discounts and break-even",
        "points": [
          "Simple interest grows from the original principal; compound interest grows from the updated balance.",
          "At 10% annually, 1,000 becomes 1,210 after two yearly compounding periods."
        ],
        "questions": [
          "Compare two years of simple and compound interest on 2,000 at 5%.",
          "A 25% markup is followed by a 20% discount. What is the profit?",
          "How many units recover a fixed cost of 600 at contribution 15 per unit?"
        ]
      },
      {
        "name": "Algebra and inequalities",
        "points": [
          "Translate quantity relationships into equations with explicit units.",
          "For hourly cost 100 + 5h versus 40 + 8h, equality occurs at h=20."
        ],
        "questions": [
          "Which plan is cheaper above the intersection?",
          "A number increased by one quarter is 75. Find the number.",
          "Why must an inequality reverse when divided by a negative number?"
        ]
      },
      {
        "name": "Sets and overlapping counts",
        "points": [
          "For two finite sets, count each once then subtract the intersection once.",
          "If 30 study Java, 20 study SQL and 12 study both, 38 study at least one."
        ],
        "questions": [
          "In a class of 50, how many study neither?",
          "What minimum overlap is necessary if 40 of 50 study Java and 30 study SQL?",
          "How would the counting rule extend to three subjects?"
        ]
      },
      {
        "name": "Conditional probability using counts",
        "points": [
          "Translate percentages into counts before reversing a condition. In a group of 1,000 applicants, 100 are experienced. If 80 experienced and 90 other applicants pass, 170 pass altogether.",
          "The fraction experienced among those who passed is 80/170, while the pass rate among experienced applicants is 80/100. Draw the two-by-two table to see the different denominators."
        ],
        "questions": [
          "What fraction of applicants who failed were experienced?",
          "If experience prevalence doubles while both group pass rates stay fixed, how does the experienced share among passers change?"
        ]
      }
    ]
  },
  {
    "name": "Verbal ability",
    "sources": [
      {
        "title": "ETS verbal reasoning",
        "url": "https://www.ets.org/gre/test-takers/general-test/prepare/content/verbal-reasoning.html"
      },
      {
        "title": "Purdue OWL conciseness",
        "url": "https://owl.purdue.edu/owl/general_writing/academic_writing/conciseness/index.html"
      }
    ],
    "concepts": [
      {
        "name": "Reading comprehension and inference",
        "points": [
          "Separate the author's claim from the evidence offered.",
          "An inference must follow from the passage and stay within its scope.",
          "Worked example — 'Every benchmark in this report used cached reads' limits any speed claim to that tested workload."
        ],
        "questions": [
          "A report says latency fell for cached requests. Does it establish faster writes? Explain.",
          "Which evidence would support the broader claim that most users saw an improvement?",
          "Give one statement that is possible but unsupported by the evidence.",
          "Which test would distinguish a faster database from a larger cache?"
        ]
      },
      {
        "name": "Grammar and sentence revision",
        "points": [
          "Identify the subject before choosing verb number.",
          "Replace vague pronouns and redundant phrases with specific nouns and verbs.",
          "Worked example — 'The list of endpoints is growing' agrees with the singular head noun list."
        ],
        "questions": [
          "Correct the agreement in 'The list of endpoints are growing.'",
          "Revise 'Due to the fact that it failed, it was retried' to identify the failing operation.",
          "Rewrite 'Each of the reports have a chart.'",
          "Clarify the referent in 'The cache read the file before it expired.'"
        ]
      },
      {
        "name": "Paragraph order and spoken explanation",
        "points": [
          "Introduce an entity before using a pronoun that refers to it.",
          "Explain a technical decision using a goal, evidence, a trade-off and an outcome.",
          "Worked example — A concise design account can follow goal → observation → decision → measured effect: slow lookup, full scan, new index, lower latency."
        ],
        "questions": [
          "Order these statements and justify it: 'We indexed it.' 'The query scanned every row.' 'Median latency fell.'",
          "Give a 60-second project explanation that includes one measured result.",
          "Which sentence should introduce the metric's baseline?",
          "How could you communicate the cost of your change in one sentence?"
        ]
      },
      {
        "name": "Vocabulary and sentence completion",
        "points": [
          "Use connectors to identify contrast, cause or agreement before selecting a word.",
          "In 'Although the implementation was complex, the API was ___,' the contrast favors straightforward over intricate."
        ],
        "questions": [
          "Choose a suitable completion and justify the clue.",
          "How does replacing although with because change the expected relationship?",
          "When do two plausible synonyms differ in tone?"
        ]
      },
      {
        "name": "Evidence and argument strength",
        "points": [
          "Identify the claim, then ask whether the evidence rules out plausible alternatives.",
          "A faster benchmark after an index change does not establish causation if the database also became warm."
        ],
        "questions": [
          "What controlled comparison would strengthen the claim?",
          "Identify an untested assumption behind 'users prefer the new design because traffic rose.'",
          "Give one counterexample that weakens the inference."
        ]
      },
      {
        "name": "Communicating uncertainty precisely",
        "points": [
          "Separate the observation, inference and proposed test. Replace vague claims such as 'it is clearly broken' with a bounded statement about the evidence.",
          "Observation: the timeout rate rose after 14:00. Inference: a pool limit may be contributing. Test: compare connection wait time with query duration across that interval."
        ],
        "questions": [
          "Rewrite 'the rollout caused all failures' using only the observation given.",
          "Give a two-sentence incident update that distinguishes a confirmed fact from a hypothesis."
        ]
      }
    ]
  },
  {
    "name": "Logical reasoning",
    "sources": [
      {
        "title": "Stanford Introduction to Logic",
        "url": "https://logic.stanford.edu/intrologic/homepage/index.html"
      },
      {
        "title": "TCS NQT hiring assessment",
        "url": "https://www.tcs.com/careers/india/tcs-all-india-nqt-hiring"
      }
    ],
    "concepts": [
      {
        "name": "Conditionals and syllogisms",
        "points": [
          "If A implies B, its contrapositive is equivalent; reversing the implication changes the claim.",
          "One counterexample disproves a universal conclusion.",
          "Worked example — If every reviewer is an engineer, an engineer who never reviews supplies a counterexample to the converse."
        ],
        "questions": [
          "All reviewers are engineers. Some engineers mentor. Must any reviewer mentor? Explain.",
          "If a build passes only when tests pass, what follows from a failing test?",
          "Write the converse and contrapositive of 'If approved, then tested.'",
          "Is 'some engineers do not review' inconsistent with the original claim?"
        ]
      },
      {
        "name": "Arrangements and constraints",
        "points": [
          "Translate each clue into a position, ordering or exclusion constraint.",
          "Enumerate remaining cases when a clue does not uniquely determine an order.",
          "Worked example — With A before C and B not first, A must lead; ABC and ACB both remain possible."
        ],
        "questions": [
          "Arrange A, B and C when A precedes C and B cannot be first. List all valid orders.",
          "Which additional clue would force a single order?",
          "If B must immediately precede C, which order survives?",
          "What single clue forces ACB?"
        ]
      },
      {
        "name": "Patterns and data sufficiency",
        "points": [
          "Test a candidate sequence rule against every supplied term.",
          "For sufficiency questions, test each statement alone before combining them.",
          "Worked example — For x+y=8 and x>y with both positive, (5,3), (6,2) and (7,1) all fit, so x is undetermined."
        ],
        "questions": [
          "Propose a rule for 2, 6, 12, 20 and predict the next value. Is that rule unique?",
          "For positive integers x and y, do x+y=8 and x>y determine x? Show the possibilities.",
          "Would x−y=2 make the answer unique?",
          "How could you test sufficiency without finding every solution?"
        ]
      },
      {
        "name": "Truth tables and connectives",
        "points": [
          "For inclusive OR the outcome is true when either or both operands are true.",
          "'At least one check passed' can be true even if both checks passed."
        ],
        "questions": [
          "Build truth tables for OR and exclusive OR.",
          "Negate 'A and B' using De Morgan's law.",
          "Which assignments make (A implies B) false?"
        ]
      },
      {
        "name": "Order relations and deductions",
        "points": [
          "Transitivity lets constraints combine across a chain but gives no relationship between incomparable elements.",
          "If A precedes B and C precedes B, A and C can still appear in either order."
        ],
        "questions": [
          "List all valid orders for those three tasks.",
          "What added condition creates an impossible cycle?",
          "How can a diagram expose a contradiction faster than trying permutations?"
        ]
      },
      {
        "name": "Testing universal statements",
        "points": [
          "A universal claim fails if a single case satisfies its premise and violates its conclusion. Failure to find a counterexample in a sample cannot prove universality.",
          "To test 'every remote worker uses VPN', inspect a remote worker and a person known to be off VPN. A person known to be on VPN cannot refute the claim on that fact alone."
        ],
        "questions": [
          "Why can an office worker who uses VPN coexist with the rule?",
          "What minimal counterexample refutes 'every approved order is paid and shipped'?"
        ]
      }
    ]
  }
];
