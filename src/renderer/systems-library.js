// Original study notes and interview-style completion prompts. Source links are further reading.
export const systems = [
  {
    "name": "Low-level design (LLD)",
    "concepts": [
      {
        "name": "Domain model and invariants",
        "points": [
          "A job application owns its current stage and permitted transitions. Give that object one operation that validates a transition before recording it.",
          "Use value objects for quantities or identifiers whose equality comes from their contents. Define which entities retain identity after their fields change."
        ],
        "questions": [
          "Draw the objects needed for application stage history. Which one owns the transition rule?",
          "How would you prevent a rejected application from switching directly to the offer stage?",
          "How would you model a task spanning midnight without ever storing negative duration?",
          "How would you handle two clients updating the same application stage from different versions?"
        ]
      },
      {
        "name": "Contracts and composition",
        "points": [
          "Specify what an operation accepts, returns and guarantees on failure. Every implementation of an interface must preserve those guarantees.",
          "Compose a planner with a scheduling policy so that changing the priority rule does not alter storage or presentation code."
        ],
        "questions": [
          "Design a scheduling policy interface with two interchangeable implementations.",
          "Which test would expose a replacement policy that silently drops pinned tasks?",
          "Write a contract for a study timer's pause operation when the timer is already paused.",
          "How would you inject a controllable clock so scheduling tests remain deterministic?"
        ]
      },
      {
        "name": "Patterns with a concrete purpose",
        "points": [
          "Strategy represents a choice of interchangeable algorithms. A factory centralizes construction when creation depends on configuration.",
          "An observer receives notifications after state changes. Define who owns subscriptions and how listeners detach when a screen closes."
        ],
        "questions": [
          "Where would Strategy simplify switching from deadline-first to weakest-topic-first scheduling?",
          "How would you prevent duplicated notifications after a learner reopens the roadmap?",
          "How would you add a weekly scheduling strategy without editing the task entity?",
          "What delivery guarantees should a progress observer assume if notifications can be duplicated?"
        ]
      },
      {
        "name": "Persistence boundaries and tests",
        "points": [
          "Keep business rules usable without the database. A repository handles loading and saving the aggregate while the service defines the transaction boundary.",
          "Exercise state transitions in unit tests and verify constraints, concurrent edits and rollback against a real database."
        ],
        "questions": [
          "How would you make a task update and its history entry succeed or fail together?",
          "Which failure would a fake repository miss that an integration test could reveal?",
          "Where should you map a database uniqueness violation into a business error?",
          "Which repository integration test proves an update cannot overwrite a newer version?"
        ]
      },
      {
        "name": "State machines and lifecycle",
        "points": [
          "A transition table lists which events are legal in each state and what changes survive a restart.",
          "Persist previous and next states together with a cause so transitions can be audited."
        ],
        "questions": [
          "Which transitions are valid for a paused, finished or abandoned focus session?",
          "How would a manual correction to yesterday's session be recorded?",
          "Which transition tests must run for two simultaneous finish commands?",
          "Where should transition side effects happen relative to commit?"
        ]
      },
      {
        "name": "Value objects and equality",
        "points": [
          "Represent money, duration and calendar dates with explicit units and validation.",
          "Immutable value objects support predictable equality and stable hash keys."
        ],
        "questions": [
          "What bug can occur when a mutable field participates in a map key's hash?",
          "How do task identity and equal task titles differ?",
          "Which type should represent a local calendar deadline across time zones?",
          "How would you model a zero-minute session that is still running?"
        ]
      },
      {
        "name": "Concurrency and optimistic updates",
        "points": [
          "Use version-checked writes to detect stale edits instead of overriding another user's changes.",
          "Return the current version with a conflict so the caller can decide which fields to merge."
        ],
        "questions": [
          "Two editors save different fields at once. When is automatic merging safe?",
          "How should a failed version check be reported?",
          "Which test interleaving proves an edit conflict is detected?",
          "When would a short pessimistic lock be simpler?"
        ]
      },
      {
        "name": "Testing time-dependent policies",
        "points": [
          "Pass a clock into an expiry policy so tests control the boundary. Choose explicitly whether a token is valid at its exact expiry instant.",
          "A token expires at 12:00:00Z. Test just before, exactly at and just after expiry using a fixed clock. Ensure the public contract matches each expected result."
        ],
        "questions": [
          "Which behaviors belong in the clock adapter and which in the policy?",
          "Why might a test based on a one-second sleep be flaky even if the policy is correct?"
        ]
      }
    ],
    "sources": [
      {
        "title": "Oracle • Object-oriented concepts",
        "url": "https://docs.oracle.com/javase/tutorial/java/concepts/"
      }
    ]
  },
  {
    "name": "High-level system design (HLD)",
    "concepts": [
      {
        "name": "Requirements and capacity",
        "points": [
          "Identify the user operation and choose numerical targets for latency, freshness and availability.",
          "Estimate peak requests per second, bytes per record and retention. Explicit units help distinguish storage capacity from traffic."
        ],
        "questions": [
          "A service receives 864,000 writes per day. Estimate average and tenfold peak write rates.",
          "What additional information would you request before choosing a database?",
          "How many bytes per day would 10 writes per second at 2 KB per write consume before indexes?",
          "How would a ten-minute peak change your design if the average load stays steady?"
        ]
      },
      {
        "name": "API and data boundaries",
        "points": [
          "Choose keys and indexes from the reads and writes a service must support. Keep strongly coupled invariants inside one transaction where possible.",
          "Define pagination ordering, request validation and failure responses. Use a stable tie-breaker when timestamps can match."
        ],
        "questions": [
          "Design an endpoint for a learner's most recent attempts. Which composite index supports it?",
          "What happens to offset pagination when new attempts arrive during a scan?",
          "How would an API let a caller resume listing attempts when multiple records have identical timestamps?",
          "Which validation rules belong at the HTTP boundary, and which must also hold for background jobs?"
        ]
      },
      {
        "name": "Load balancing, caching and invalidation",
        "points": [
          "A load balancer distributes requests among healthy replicas. Externalize session state when any replica must handle a follow-up request.",
          "Cache-aside reads populate missing values from the source. Choose an expiration policy and how writes invalidate entries."
        ],
        "questions": [
          "Draw the read and write paths of a cached leaderboard.",
          "How would you protect the database when many popular keys expire together?",
          "A cache entry outlives its source record. What user-visible behavior should the read path provide?",
          "How does a cache stampede differ from persistently low hit rate?"
        ]
      },
      {
        "name": "Replication and partitioning",
        "points": [
          "Replication creates multiple copies and can improve read capacity or recovery. Replication lag affects read-after-write behavior.",
          "Partitioning spreads records by key. Skewed keys can overload a partition even when aggregate utilization is low."
        ],
        "questions": [
          "How could a learner see yesterday's score immediately after saving a new one?",
          "Pick a partition key for practice attempts. How would a single very active tenant affect it?",
          "Which writes should read from the primary immediately afterward, and for how long?",
          "How would you move a hot partition while writes continue?"
        ]
      },
      {
        "name": "Queues and idempotency",
        "points": [
          "A queue buffers work when arrival and processing rates differ. Monitor the age of the oldest message alongside queue depth.",
          "An idempotency key records which operation a retry represents. Couple the deduplication record with the effect so a crash cannot apply it twice."
        ],
        "questions": [
          "A worker crashes after saving a report but before acknowledging its message. What should happen next?",
          "What should the API do when a client reuses one key with different request data?",
          "What retention period should a request deduplication record have?",
          "How would you distinguish a delayed message from a poison message that repeatedly fails?"
        ]
      },
      {
        "name": "Failure isolation and backpressure",
        "points": [
          "Give downstream calls a bounded deadline. Exponential backoff with jitter spreads retries over time.",
          "Limit queued work and concurrent requests. A circuit breaker can suspend calls to a failing dependency while it recovers."
        ],
        "questions": [
          "Why can retries at every service layer amplify a brief outage?",
          "Which work could a study app defer when its analytics service falls behind?",
          "Which client-visible error should result when an overloaded service rejects optional work?",
          "How would you choose a deadline for a downstream call within a 300 ms request budget?"
        ]
      },
      {
        "name": "Consistency and ordering",
        "points": [
          "A monotonic version lets readers reject stale updates even when messages arrive out of order.",
          "Choose a consistency requirement per operation. Read-your-writes may matter more than global ordering for a personal note."
        ],
        "questions": [
          "Which field would you use to order updates from one user?",
          "How can clock skew reorder events from two devices?",
          "When is eventual consistency acceptable for a progress chart?",
          "How would you preserve read-your-writes after a client changes replicas?"
        ]
      },
      {
        "name": "Rate limiting and fairness",
        "points": [
          "Token buckets permit bounded bursts while limiting the long-run rate.",
          "Choose the quota key carefully and provide callers a clear retry policy. Shared counters trade accuracy against coordination cost."
        ],
        "questions": [
          "How would you allow 20 requests immediately and refill at one per second?",
          "What happens when each replica enforces the full quota independently?",
          "How would you avoid penalizing all students behind one IP?",
          "Which metric indicates that an allowance is too restrictive?"
        ]
      },
      {
        "name": "Asynchronous work and outbox",
        "points": [
          "Store a business update and a pending event within one database transaction.",
          "A relay publishes pending events, then marks delivery. Consumers handle duplicates if the relay crashes mid-delivery."
        ],
        "questions": [
          "What inconsistency occurs when a transaction commits but publishing fails?",
          "Why can the relay emit a duplicate even with an outbox?",
          "How do you identify an event that has stopped progressing?",
          "Which order must be preserved for application-stage changes?"
        ]
      },
      {
        "name": "Estimating queue drain time",
        "points": [
          "Drain time depends on spare processing capacity. A backlog does not clear while arrivals match or exceed the service rate.",
          "With 90 arrivals/s, capacity of 120/s and 9,000 queued tasks, the backlog clears in approximately 300 seconds under steady rates. Account separately for retries and partition imbalance."
        ],
        "questions": [
          "How does the estimate change when arrivals increase to 115/s?",
          "Which metrics reveal that one hot partition invalidates the aggregate estimate?"
        ]
      }
    ],
    "sources": [
      {
        "title": "Microsoft • Cloud design patterns",
        "url": "https://learn.microsoft.com/en-us/azure/architecture/patterns/"
      },
      {
        "title": "AWS Builders' Library • Idempotent APIs",
        "url": "https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/"
      }
    ]
  },
  {
    "name": "Docker",
    "concepts": [
      {
        "name": "Images, containers and layers",
        "points": [
          "An image packages a filesystem and runtime configuration. A running container adds process isolation and a writable layer.",
          "Pin the base image deliberately and rebuild when updates are required. Keep generated files and irrelevant inputs outside the build context."
        ],
        "questions": [
          "Why can two containers created from one image have different filesystem contents?",
          "How does changing a dependency manifest affect cached build steps?",
          "Which build inputs determine whether two images produced from the same commit are identical?",
          "What happens to edits made inside a running container after it is replaced?"
        ]
      },
      {
        "name": "Dockerfiles and multi-stage builds",
        "points": [
          "Separate compiling and testing from the runtime stage. Copy only the files necessary to start the program.",
          "Install dependencies before copying frequently edited source where feasible. Run the final service with the minimum required privileges."
        ],
        "questions": [
          "Sketch a multi-stage build for a Spring Boot JAR.",
          "Which change lets a source edit reuse downloaded build dependencies?",
          "How would you prove the final Java runtime image can start without its compiler?",
          "Which files should a project-specific .dockerignore exclude, and why?"
        ]
      },
      {
        "name": "Compose, networks and persistent state",
        "points": [
          "Compose describes services, networks and volumes together. Services on one Compose network can locate one another by service name.",
          "A named volume can preserve PostgreSQL data across container replacement. A readiness check distinguishes a started process from a usable database."
        ],
        "questions": [
          "Why does a JDBC URL with localhost fail inside an API container when PostgreSQL is in another container?",
          "How would you replace the API and database containers while preserving study records?",
          "How would you inspect the API's effective database host inside a Compose service?",
          "Which startup condition can a simple container dependency declaration fail to guarantee?"
        ]
      },
      {
        "name": "Networking and published ports",
        "points": [
          "A container listens on its own interfaces. Publish a host port when processes outside the container network need access.",
          "A user-defined bridge network offers service discovery and limits which containers share a network."
        ],
        "questions": [
          "When should a database be reachable only on the application network?",
          "Which ports appear in a host-to-container mapping of 8081 to 8080?",
          "Why can a service bound to container loopback be unreachable through a published port?",
          "How would you diagnose a port collision before restarting the stack?"
        ]
      },
      {
        "name": "Runtime health and logs",
        "points": [
          "Write application events to standard output and error so the container runtime can collect them.",
          "Capture exit status and recent logs before recreating a failing service. A health check samples application behavior."
        ],
        "questions": [
          "Which diagnostic distinguishes an immediate crash from a process that serves no requests?",
          "What useful request should a health probe make?",
          "How would log rotation protect a long-running development machine?",
          "What happens to in-flight requests if shutdown is too abrupt?"
        ]
      },
      {
        "name": "Registries, tags and digests",
        "points": [
          "A tag is a movable label. A digest identifies the content that was pulled.",
          "Record digests with release metadata and intentionally rebuild to receive upstream fixes."
        ],
        "questions": [
          "How can two deployments using the same tag run different bytes?",
          "Which identifier enables a reproducible rollback?",
          "What would you record alongside the image to reproduce the release?",
          "How would you roll forward after a pinned parent image receives an update?"
        ]
      },
      {
        "name": "Lab: repair a failing Compose deployment",
        "points": [
          "Run docker compose ps and docker compose logs to identify the first failing service. Compare the rendered compose configuration with the environment expected by the application.",
          "Reproduce a wrong database host in a disposable local stack. Correct the service name and verify the API can persist a record after container replacement."
        ],
        "questions": [
          "Which symptom separates a DNS failure from refused TCP connections?",
          "How would you detect a bind mount masking files included in the image?",
          "Which health signal confirms that database migrations have finished?",
          "What test proves the fix preserved application data?"
        ]
      },
      {
        "name": "PID 1 and graceful termination",
        "points": [
          "Container stop signals reach the entry process. Prefer an executable entrypoint or explicitly forward signals from a wrapper to the child process.",
          "Run a local service with a shutdown hook, stop the container, and inspect the logs for the hook before exit. Repeat with a shell wrapper and compare observed behavior."
        ],
        "questions": [
          "How would you detect that forced termination happened after the grace period?",
          "Which cleanup actions must tolerate interruption halfway through shutdown?"
        ]
      }
    ],
    "sources": [
      {
        "title": "Docker • Building best practices",
        "url": "https://docs.docker.com/build/building/best-practices/"
      },
      {
        "title": "Docker • Compose application model",
        "url": "https://docs.docker.com/compose/intro/compose-application-model/"
      }
    ]
  },
  {
    "name": "Kubernetes",
    "concepts": [
      {
        "name": "Pods, Deployments and Services",
        "points": [
          "A Pod groups containers sharing a network identity. A Deployment reconciles replicas to its desired template.",
          "A Service targets matching Pods and provides a stable endpoint as Pod addresses change."
        ],
        "questions": [
          "Trace an API request from a Service to a Pod.",
          "What would you inspect if healthy Pods receive no Service traffic?",
          "What is the difference between deleting one Pod and scaling its Deployment to zero?",
          "How would a selector mismatch appear in Service endpoints?"
        ]
      },
      {
        "name": "Configuration and service access",
        "points": [
          "ConfigMaps hold ordinary configuration. Secrets carry sensitive values and require appropriate access controls.",
          "Namespaces organize resources. Service accounts and role bindings define Kubernetes API access for workloads."
        ],
        "questions": [
          "Which settings for a JDBC connection belong in a ConfigMap and which in a Secret?",
          "Which workload should be allowed to read the database credential?",
          "How would you rotate an application secret when its value is injected as an environment variable?",
          "What permission would a logging sidecar need to read its own ConfigMap?"
        ]
      },
      {
        "name": "Health checks and resources",
        "points": [
          "Readiness controls traffic eligibility. Liveness can restart an unhealthy container. A startup probe gives slow applications time to initialize.",
          "The scheduler uses resource requests to place Pods. Memory limits and CPU limits affect running workloads differently."
        ],
        "questions": [
          "How can a liveness probe that depends on PostgreSQL cause unnecessary restarts?",
          "What evidence would you inspect for a Pending Pod or an OOMKilled container?",
          "Which signals distinguish CPU throttling from a slow database dependency?",
          "How could an overly aggressive readiness probe degrade capacity during peak traffic?"
        ]
      },
      {
        "name": "Rollouts and rollback",
        "points": [
          "A Deployment can replace Pods gradually. Surge and unavailable limits trade spare capacity for rollout speed.",
          "Keep schema changes compatible with both application versions during transition. A Deployment rollback only restores a workload template."
        ],
        "questions": [
          "What happens to old and new replicas if the new version fails its readiness check?",
          "Design an application rollback after adding a database column.",
          "How does setting both maxSurge and maxUnavailable affect spare capacity requirements?",
          "Which deployment facts would you capture before deciding to undo a rollout?"
        ]
      },
      {
        "name": "Persistent volumes and claims",
        "points": [
          "A claim requests storage independently of the Pod that mounts it. Storage classes select provisioning behavior.",
          "Inspect access mode, reclaim policy and zone constraints before replacing a stateful workload."
        ],
        "questions": [
          "Which resources must exist before a claim can bind?",
          "What is the consequence of deleting a claim under a delete reclaim policy?",
          "Why might a Pod fail to schedule even when its volume exists?",
          "Which recovery test proves persisted database files are usable?"
        ]
      },
      {
        "name": "Ingress and service routing",
        "points": [
          "An Ingress declares HTTP routing intent and needs a matching controller. Routes usually forward to Services.",
          "Check host, path, certificate and backend readiness separately to locate routing failures."
        ],
        "questions": [
          "How would you route /api and /docs to separate workloads?",
          "What would a TLS error tell you that a backend 503 would not?",
          "What happens if no controller handles the Ingress class?",
          "Where would you investigate an empty endpoint list?"
        ]
      },
      {
        "name": "Autoscaling and capacity",
        "points": [
          "A horizontal autoscaler adjusts the requested replica count using observed metrics.",
          "Replica scaling requires enough node resources. CPU utilization targets depend on defined CPU requests."
        ],
        "questions": [
          "Which signal would you choose for a queue-backed worker?",
          "How can an autoscaler request more Pods without increasing throughput?",
          "Why introduce a stabilization interval when reducing replicas?",
          "How would you verify that the database can handle more application replicas?"
        ]
      },
      {
        "name": "Lab: trace a failed rollout",
        "points": [
          "Use rollout status and Deployment events first. For stalled Pods compare describe output, container exit reasons and logs from the previous container.",
          "Introduce a readiness path typo in a local Deployment. Inspect ready replicas and EndpointSlices before and after correcting it."
        ],
        "questions": [
          "Which evidence distinguishes ImagePullBackOff from CrashLoopBackOff?",
          "How can a running Pod disappear from Service traffic?",
          "When would you inspect scheduler events instead of application logs?",
          "Which check proves the restored Service serves the intended application revision?"
        ]
      },
      {
        "name": "Disruptions during a node drain",
        "points": [
          "A PodDisruptionBudget limits voluntary disruptions for matching workloads. Its protection depends on available replicas and the eviction path.",
          "With three healthy replicas and minAvailable set to two, evicting one leaves no budget for another voluntary eviction until availability recovers."
        ],
        "questions": [
          "Why can the second eviction block when a replacement pod remains Pending?",
          "Which failure cases can still reduce availability below the budget?"
        ]
      }
    ],
    "sources": [
      {
        "title": "Kubernetes • Concepts",
        "url": "https://kubernetes.io/docs/concepts/"
      },
      {
        "title": "Kubernetes • Troubleshooting applications",
        "url": "https://kubernetes.io/docs/tasks/debug/debug-application/"
      }
    ]
  },
  {
    "name": "AWS cloud architecture",
    "concepts": [
      {
        "name": "Regions, zones and recovery",
        "points": [
          "Availability Zones isolate infrastructure failures within a Region. Plan the dependencies of the whole request path across zones.",
          "Define the acceptable recovery time and acceptable data loss before selecting backup and replication options."
        ],
        "questions": [
          "Draw a two-zone API and identify its remaining single points of failure.",
          "What restore exercise would demonstrate that backups meet a ten-minute data-loss target?",
          "How would you recover if an entire Region were unavailable rather than one zone?",
          "Which backup test verifies both database availability and application-level consistency?"
        ]
      },
      {
        "name": "IAM and shared responsibility",
        "points": [
          "An IAM role grants scoped permissions using temporary credentials. Give a workload only the actions and resources it needs.",
          "Managed services transfer some operational duties to AWS. Customers still configure access, data retention and application permissions."
        ],
        "questions": [
          "How can a worker read one S3 prefix without storing long-lived keys?",
          "Who defines database access rules when PostgreSQL runs on RDS?",
          "How would a compromised read-only worker role differ in impact from an administrator role?",
          "How can you narrow permissions for a workload after observing its normal operation?"
        ]
      },
      {
        "name": "VPC routing and isolation",
        "points": [
          "A subnet belongs to one Availability Zone. Route tables determine the next hop for destination ranges.",
          "Security groups are stateful access controls on network interfaces. Place databases on private subnets and restrict access to the application tier."
        ],
        "questions": [
          "Trace a request from a public load balancer to a private application and database.",
          "How would you allow database traffic from application instances without opening access to the internet?",
          "Why might a private app reach the database yet fail to download updates?",
          "How does return traffic behave with a security group compared with a stateless network ACL?"
        ]
      },
      {
        "name": "Compute, storage and costs",
        "points": [
          "Compare EC2, managed containers and Lambda using workload duration, traffic patterns and operating effort.",
          "Use S3 for objects and RDS for relational transactions. Estimate compute, storage, network transfer and logging costs before deploying."
        ],
        "questions": [
          "Pick compute for a steady API and for occasional thumbnail processing. Explain each choice.",
          "How would you estimate monthly cost and clean up a short-lived demo environment?",
          "When might Lambda cold starts change your choice for an interactive backend?",
          "How could moving large responses between regions affect the monthly bill?"
        ]
      },
      {
        "name": "S3 object storage and lifecycle",
        "points": [
          "An object is retrieved by bucket and key. Versioning retains earlier versions when enabled.",
          "Lifecycle rules can transition or expire data. Consider retention, recovery and request costs before selecting a storage class."
        ],
        "questions": [
          "How would you structure keys for daily study exports?",
          "What extra cleanup is needed when versioned objects expire?",
          "Which permission allows uploading backups without reading all learner records?",
          "What would you test after restoring an archived export?"
        ]
      },
      {
        "name": "RDS availability and restore",
        "points": [
          "A standby supports failover, while read replicas can serve suitable read workloads. Capabilities depend on the chosen deployment type.",
          "Compare point-in-time restore with replica promotion for corruption and outage scenarios."
        ],
        "questions": [
          "Can replication protect against an accidental logical deletion?",
          "How would you determine a realistic recovery time using a restored instance?",
          "Which workload can tolerate reads from a lagging replica?",
          "What should connection pools do during a database failover?"
        ]
      },
      {
        "name": "Monitoring and cost controls",
        "points": [
          "CloudWatch metrics, logs and alarms expose workload behavior. Billing budgets track spend thresholds.",
          "A budget alert can arrive after usage has already accrued. Use explicit resource teardown and billing checks for experiments."
        ],
        "questions": [
          "Which cost categories remain after stopping an EC2 instance?",
          "Which alarm would warn about a full RDS volume?",
          "How would you distinguish service latency from slow queries?",
          "Who should receive an alert for a forgotten training environment?"
        ]
      },
      {
        "name": "Lab: diagnose a broken application path",
        "points": [
          "Trace load balancer target health, subnet routes, security groups, listener settings and application logs hop by hop. Check name resolution from the application tier.",
          "Work from a diagram and sample health messages before making any live changes. Identify one observation that tests each hypothesis and estimate the impact of a proposed fix."
        ],
        "questions": [
          "A target times out on health checks but answers locally. Which path would you verify?",
          "How could an IAM change cause an application to fail after successful deployment?",
          "What separates a database connection timeout from a credential rejection?",
          "How would you validate recovery without broadening network access?"
        ]
      },
      {
        "name": "Recovery rehearsal with measured targets",
        "points": [
          "RPO bounds acceptable data loss and RTO bounds acceptable recovery time. Validate both with an isolated restore and an application-level consistency check.",
          "A restored database is current through 10:27 after a failure at 10:30. Service becomes usable at 10:52. Observed loss window is three minutes and recovery takes twenty-two minutes."
        ],
        "questions": [
          "Did this exercise meet an RPO of five minutes and an RTO of twenty?",
          "Which checks should run before routing users to the restored service?"
        ]
      }
    ],
    "sources": [
      {
        "title": "AWS • Well-Architected Framework",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
      },
      {
        "title": "AWS • IAM best practices",
        "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
      },
      {
        "title": "AWS • VPC fundamentals",
        "url": "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html"
      }
    ]
  },
  {
    "name": "DevOps and CI/CD",
    "concepts": [
      {
        "name": "Git and reviewable changes",
        "points": [
          "A commit records a snapshot with parent history. A branch points to its current commit.",
          "Use a small feature branch and automated checks to make a change reviewable. Reverting a published change adds a compensating commit."
        ],
        "questions": [
          "How would you undo a published feature while preserving shared branch history?",
          "What evidence should a reviewer see before a database migration is merged?",
          "When should you choose revert over reset for a commit consumed by colleagues?",
          "How could you split a large backend feature so each commit is testable?"
        ]
      },
      {
        "name": "Pipelines and build artifacts",
        "points": [
          "A workflow responds to an event and runs jobs on runners. Dependency relationships order jobs, while independent jobs can run concurrently.",
          "Build a versioned artifact once and promote that exact artifact through environments. Cache dependencies separately from release artifacts."
        ],
        "questions": [
          "Design a test, package and release workflow for a Java application.",
          "How would you demonstrate that the deployed artifact is the one tested in staging?",
          "What should happen to packaging if one integration test job fails?",
          "How do two simultaneous releases avoid publishing artifacts under the same version?"
        ]
      },
      {
        "name": "Deployment strategies and migrations",
        "points": [
          "Rolling, blue-green and canary releases expose different amounts of traffic to a new version at a time.",
          "Use an expand-and-contract migration when versions overlap. Measure user-facing errors and latency before increasing rollout percentage."
        ],
        "questions": [
          "A canary has higher latency than the old version. What should the release process do?",
          "How could you rename a database field while an older service still reads it?",
          "How would you route a stable subset of requests to a canary?",
          "What rollback instructions must accompany a release that writes a new data format?"
        ]
      },
      {
        "name": "Infrastructure as code",
        "points": [
          "Declarative configuration records the intended infrastructure. A plan previews changes before apply reconciles actual resources.",
          "State maps resources to configuration and can contain sensitive values. Protect it, manage concurrent writes and review destructive changes."
        ],
        "questions": [
          "What is drift, and how would you spot a manually changed resource?",
          "Why is reviewing a replacement of a persistent volume more important than a label update?",
          "How can an infrastructure plan become stale before it is applied?",
          "What procedure avoids two operators changing the same state at the same time?"
        ]
      },
      {
        "name": "Release versioning and provenance",
        "points": [
          "Attach a version, source revision and artifact checksum to a release.",
          "Record which build produced the artifact and promote the verified bytes to the next environment."
        ],
        "questions": [
          "How would you trace a user's installed binary back to a source commit?",
          "What should happen if a release version already exists?",
          "How does an artifact signature differ from a checksum?",
          "Which files must be archived to reproduce a database upgrade?"
        ]
      },
      {
        "name": "Integration tests and deployment gates",
        "points": [
          "A unit test exercises one behavior in isolation. An integration test checks boundaries such as database constraints.",
          "A deployment gate should block on meaningful evidence. Repeatedly rerunning a flaky test can hide regressions."
        ],
        "questions": [
          "Which test would reveal a query that only fails on PostgreSQL?",
          "How would you test compatibility with last month's study database?",
          "Why is a successful process start insufficient as a release gate?",
          "How would you keep flaky end-to-end tests from masking a real release failure?"
        ]
      },
      {
        "name": "Configuration and secret handling",
        "points": [
          "Keep environment-specific values outside the release artifact. Validate required settings at startup.",
          "Distribute credentials through scoped secret stores and rotate them without leaking values into logs or compiled images."
        ],
        "questions": [
          "Which settings belong in version control and which require secret storage?",
          "What should an app do if its expected database name is missing?",
          "How can an operator diagnose invalid credentials without logging the password?",
          "How would you rotate a token during a rolling deployment?"
        ]
      },
      {
        "name": "Lab: investigate a release that passed CI",
        "points": [
          "Compare the deployed digest, runtime configuration, migration history and service identity against the tested environment. Save the failing health response and release time.",
          "Reproduce a missing configuration field in staging, apply a minimal fix and add a startup check that fails clearly on the next invalid release."
        ],
        "questions": [
          "Which artifact identifier would detect deployment of an older image?",
          "How could a migration succeed in CI yet fail under the production role?",
          "Which metric determines whether to pause rollout?",
          "How would you distinguish a release regression from an unrelated dependency outage?"
        ]
      },
      {
        "name": "Contract compatibility during rolling releases",
        "points": [
          "When old and new processes coexist, design the database and message schema for both readers. Split removal of an old field into a later release.",
          "Add a nullable replacement column, deploy compatible writers, backfill with checkpoints, validate reads, and remove the obsolete column after old readers are gone."
        ],
        "questions": [
          "How would you resume a backfill after a restart without overwriting newer values?",
          "At which step can an application rollback still read all newly written data?"
        ]
      }
    ],
    "sources": [
      {
        "title": "Git • Pro Git",
        "url": "https://git-scm.com/book/en/v2"
      },
      {
        "title": "GitHub • Understanding GitHub Actions",
        "url": "https://docs.github.com/en/actions/get-started/understand-github-actions"
      },
      {
        "title": "HashiCorp • Terraform overview",
        "url": "https://developer.hashicorp.com/terraform/intro"
      }
    ]
  },
  {
    "name": "Observability and reliability",
    "concepts": [
      {
        "name": "Logs, metrics and traces",
        "points": [
          "A structured log records an event. A metric summarizes measurements over time. A trace connects timed operations within one request.",
          "Propagate a trace context across requests and queue boundaries so a slow operation can be followed across services."
        ],
        "questions": [
          "The p95 latency doubles after a release. Which metric, trace and log entry would you inspect?",
          "Where would you inject trace context when a worker processes a queued message?",
          "What fields link a failed request log to its distributed trace?",
          "How can sampling bias hide rare failed requests?"
        ]
      },
      {
        "name": "Useful metrics and cardinality",
        "points": [
          "Record request rates, errors, latency distributions and saturation. A histogram can reveal changes in the slow tail that averages conceal.",
          "Bound the number of metric label values. Unique task IDs fit logs or traces better than persistent metric dimensions."
        ],
        "questions": [
          "Why can average response time look healthy while many customers wait too long?",
          "Which labels would you keep on a timer metric for a study API?",
          "Would status code, customer ID or endpoint template be appropriate metric dimensions? Explain each.",
          "Which measurement would distinguish elevated traffic from a saturated worker pool?"
        ]
      },
      {
        "name": "SLIs, SLOs and error budgets",
        "points": [
          "Define a service-level indicator as a count or ratio that reflects the user experience. Set a target and an evaluation window.",
          "An error budget is the tolerated fraction of bad events. Track how quickly it is consumed to guide alerts and releases."
        ],
        "questions": [
          "For 100,000 eligible requests and a 99.9% success target, how many failures fit the budget?",
          "Choose a useful SLI for saving a task. Which requests enter the denominator?",
          "What happens to the allowable error count if request volume drops tenfold?",
          "Why should fast failures count against an availability target even when latency stays low?"
        ]
      },
      {
        "name": "Percentiles and latency distributions",
        "points": [
          "A percentile describes the fraction of observations below a threshold. Tail latency can degrade while the median stays steady.",
          "Merge compatible histogram buckets before calculating a service-wide percentile. Averaging per-instance percentiles can be misleading."
        ],
        "questions": [
          "What does a p99 duration of two seconds describe?",
          "Why might p99 improve when a small replica stops receiving traffic?",
          "How would you compare a cold start with a slow steady-state query?",
          "What bucket boundaries support a 300 ms latency objective?"
        ]
      },
      {
        "name": "Alert design and incident response",
        "points": [
          "An actionable alert describes a user-facing symptom, an owner and a first diagnostic step.",
          "Use dashboards to investigate changes and a timeline to distinguish contributing factors from coincidence."
        ],
        "questions": [
          "Which alert should page someone overnight versus wait for office hours?",
          "How would you detect a growing backlog before users miss deadlines?",
          "What belongs in a runbook for high save-task failure rates?",
          "How would you verify service recovery before closing an incident?"
        ]
      },
      {
        "name": "Trace propagation and sampling",
        "points": [
          "A span records one timed operation, parent relationship and identifying attributes. Context travels across process boundaries.",
          "Use sampling policies deliberately. Retaining slow or failed traces may require deciding after a trace completes."
        ],
        "questions": [
          "Where should producer and consumer spans connect in an asynchronous workflow?",
          "What happens to trace visibility when one service drops propagation headers?",
          "When does head sampling miss a rare slow dependency?",
          "Which span attributes risk exposing learner data?"
        ]
      },
      {
        "name": "Budget burn from a short outage",
        "points": [
          "A 99.9 percent success objective allows 0.1 percent errors over its evaluation period. Divide the observed error fraction by the allowed fraction to estimate burn rate.",
          "A five-minute window with 2 percent failed requests burns at twenty times the allowed rate. Request volume affects how much of the entire period's budget that window consumes."
        ],
        "questions": [
          "Why does an equal-duration outage at peak traffic use more of a request-based budget?",
          "What does a longer confirmation window add to a fast-burn alert?"
        ]
      }
    ],
    "sources": [
      {
        "title": "OpenTelemetry • Signals",
        "url": "https://opentelemetry.io/docs/concepts/signals/"
      },
      {
        "title": "Google SRE • Implementing SLOs",
        "url": "https://sre.google/workbook/implementing-slos/"
      }
    ]
  },
  {
    "name": "Apache Kafka",
    "concepts": [
      {
        "name": "Topics, partitions and offsets",
        "points": [
          "A broker stores topic partitions as append-only logs. A record's offset identifies its position inside one partition.",
          "Lab: create a two-partition study-events topic locally. Produce six keyed events, then display keys, partitions and offsets with the console consumer."
        ],
        "questions": [
          "Which coordinates uniquely identify a record in a cluster?",
          "What ordering can you promise for records placed on different partitions?",
          "How does a partition key affect events for one learner?",
          "Record an example where two different records share the same numeric offset."
        ]
      },
      {
        "name": "Producers, acknowledgments and retries",
        "points": [
          "The producer batches records and the partitioner chooses a destination. Frequent small batches can trade throughput for latency.",
          "acks=all waits for the in-sync replicas required by broker policy. With idempotence enabled, supported retries can avoid duplicate broker appends."
        ],
        "questions": [
          "What happens to a retry when the broker appended the event but the acknowledgment was lost?",
          "Why does acks=all on a one-replica topic offer limited durability?",
          "How do batch size and linger time affect a sparse input stream?",
          "Lab: write a producer that reports the partition and offset returned by each successful send."
        ]
      },
      {
        "name": "Consumer groups, offsets and replay",
        "points": [
          "Within a consumer group, a partition's active ownership is assigned to one group member at a time. Separate groups can consume independently.",
          "Committing the next offset after processing supports at-least-once handling. A crash between a side effect and the commit can replay that effect."
        ],
        "questions": [
          "How many group members can read concurrently from a topic with three partitions?",
          "How would a second consumer group build an independent analytics view?",
          "Which offset should be committed after processing offset 17 successfully?",
          "Lab: stop and restart a consumer with the same group ID, then compare with a new group reading from the beginning."
        ]
      },
      {
        "name": "Replication, leaders and availability",
        "points": [
          "Each partition has a leader and may have follower replicas. Monitor in-sync replicas and under-replicated partitions when assessing durability.",
          "A minimum in-sync replica threshold with acks=all can reject writes when too few replicas remain. Select replication and placement for the failure domains you expect."
        ],
        "questions": [
          "Why would a producer receive errors while one broker still serves reads?",
          "For replication factor three and minimum ISR two, what changes when two replicas are unavailable?",
          "How does a slow replica differ from a failed leader?",
          "Lab: draw the leadership and replicas for three partitions across three brokers. Mark the effect of losing one broker."
        ]
      },
      {
        "name": "Retention, compaction and schema changes",
        "points": [
          "Time- or size-based retention removes older log segments independently of consumer progress. Lagging consumers may lose access to expired data.",
          "Compaction keeps the latest known record per key asynchronously. A keyed tombstone signals deletion. Plan schema changes for readers that may replay older records."
        ],
        "questions": [
          "Which topic policy suits a stream of every study session versus a table of current preferences?",
          "Why might a compacted topic still contain several values for one key?",
          "How would an older consumer handle a newly added optional field?",
          "Lab: propose a retention window based on expected outage duration and daily event volume."
        ]
      },
      {
        "name": "Stream processing and delivery boundaries",
        "points": [
          "Kafka Streams can aggregate keyed input and maintain local state backed by changelog topics. Window and grace settings determine how late events contribute.",
          "Kafka transactions can atomically coordinate Kafka writes and consumed offsets. External databases require their own idempotency or coordination design."
        ],
        "questions": [
          "What changes if practice events arrive an hour after they occurred?",
          "Which key should a per-learner daily total use?",
          "Why can an external email still be sent twice by a transactional Kafka application?",
          "Lab: draw the input, state store, changelog and output for a daily minutes aggregation."
        ]
      },
      {
        "name": "Diagnosing lag and connectivity",
        "points": [
          "Inspect group lag per partition, assignment changes, processing time and error logs. One hot partition can stall while the rest keep up.",
          "A client may reach a bootstrap address yet fail when the broker advertises an address it cannot resolve. Check listeners from the client's network namespace."
        ],
        "questions": [
          "Which measurements distinguish slow consumers from an abrupt input spike?",
          "Why might a host client connect while a containerized client times out?",
          "How would you handle a poison record without discarding unrelated events?",
          "Lab: pause a local consumer, produce a batch and use group description output to document catch-up."
        ]
      },
      {
        "name": "Rebuilding a read model by replay",
        "points": [
          "Treat consumer position and projection state as separate checkpoints. For a rebuild, write into a fresh projection and verify it before switching readers.",
          "Replay status events keyed by application ID. Record each event ID with the projection update in one transaction. If an event is redelivered after a crash, its ID can suppress a second update."
        ],
        "questions": [
          "How would retention limit the earliest state you can reconstruct?",
          "Which validation would catch a missing event before switching readers to the rebuilt projection?"
        ]
      }
    ],
    "sources": [
      {
        "title": "Apache Kafka • Quickstart and local practice",
        "url": "https://kafka.apache.org/quickstart/"
      },
      {
        "title": "Apache Kafka • Design, configuration and operations",
        "url": "https://kafka.apache.org/documentation/"
      },
      {
        "title": "Apache Kafka • Streams documentation",
        "url": "https://kafka.apache.org/documentation/streams/"
      }
    ]
  }
];
