// Attempts are stored by stable exercise title so changing display order preserves work.
export const exercises = [
  [
    "OOP · Java trace",
    "Dispatch and overloading",
    "Animal a = new Dog(); visit(a); a.speak(); Assume static overloads visit(Animal) and visit(Dog), and Dog overrides Animal.speak(). Predict both selections.",
    "visit(Animal) is chosen using the declared argument type. Dog.speak() runs through dynamic dispatch on the receiver.",
    "Change the declared type to Dog. Which call changes?",
  ],
  [
    "LLD · design brief",
    "A seat hold",
    "Sketch holdSeat, confirmBooking and releaseHold. Two clients request seat A1. A hold expires after five minutes. Define the invariant and a test.",
    "At most one active owner may confirm. Enforce the transition atomically in storage, use an injected clock for expiry, and test simultaneous holds and repeated confirmation.",
    "How do you make a retry return the first confirmation?",
  ],
  [
    "HLD · design brief",
    "Opening-minute ticket traffic",
    "100,000 arrivals in a minute compete for 800 tickets. Estimate average arrival rate, identify the consistency boundary and describe overload behavior.",
    "About 1,667 arrivals/second on average; peaks may be higher. Queue admission, cache event metadata, serialize inventory claims and expire abandoned holds. Measure successful claims and waiting time.",
    "What happens after the client times out but payment succeeds?",
  ],
  [
    "CN · trace",
    "TLS after TCP",
    "DNS resolution succeeds and a TCP connection opens, but HTTPS fails. Write the next three checks in order.",
    "Inspect the TLS handshake and alert, verify hostname and certificate chain including expiry and client clock, then compare protocol negotiation and SNI against a known-good client.",
    "Why would changing the HTTP request path usually have no effect here?",
  ],
  [
    "Quantitative aptitude · timed set",
    "Mixtures and divisibility",
    "1. Mix 20 L at 30% with 10 L at 60%. Find concentration. 2. Find the smallest positive integer divisible by 12 and 18. 3. How many three-digit numbers end in 5?",
    "1. (6+6)/30 = 40%. 2. LCM = 36. 3. Nine hundreds digits times ten tens digits gives 90.",
    "When is taking the simple mean of concentrations valid?",
  ],
  [
    "Verbal ability · timed set",
    "Evidence and inference",
    "A release preceded a latency spike. Database connections also saturated. Write one observation, one hypothesis and a 90-second explanation of how you would test it.",
    "Observation: both changes occurred in the measured interval. Hypothesis: longer transactions exhausted the pool. Compare transaction times, connection wait and release cohorts before assigning causation.",
    "Give a plausible competing explanation.",
  ],
  [
    "Logical reasoning · deduction",
    "Scheduling constraints",
    "Four talks A, B, C and D occupy four distinct slots. A is before B; C immediately follows A; D is before A. Give the only order and the deduction.",
    "D must precede the contiguous A,C block and B must follow A. Since C immediately follows A, B is after the block. The order is D,A,C,B.",
    "Which orders become possible if C merely follows A?",
  ],
  [
    "Backend · transaction lab",
    "A booking race",
    "Follow DBMS isolation → Spring transactions → concurrent booking test. Two requests both read AVAILABLE. Describe a failing interleaving and fix.",
    "Both can read before either writes. A conditional UPDATE WHERE status='AVAILABLE' with an affected-row check admits one claimant. Test with independent transactions synchronized before the update.",
    "How would you distinguish a retry by the same client from a competing request?",
  ],
  [
    "DSA · pattern selection",
    "Three unlabeled problems",
    "Choose an approach for (1) minimum feasible shipping capacity, (2) longest substring without repeats, (3) maximum reward from weighted non-overlapping appointments.",
    "1. Binary search on a monotone feasibility test. 2. Sliding window maintaining uniqueness. 3. Weighted interval DP using a predecessor lookup. Earliest finish alone ignores reward.",
    "Which input property justifies each choice?",
  ],
];
exercises.push(
 ["CN · incident review","Connection refused or timed out?","The same client receives connection refused on port 8080 and times out on port 8081. Explain the difference and give a listening-socket check.","A refusal usually indicates an active rejection. A timeout can occur when packets or replies are dropped. Inspect the listening address and port, routing and filtering, then compare a local request.","Why can a service bound to loopback work locally but fail remotely?"],
 ["LLD · change request","Notification delivery","Define a notification sender, retry policy and delivery record. Then add a channel with no delivery receipts.","Separate dispatch from status tracking; inject channel capabilities and a clock. Record unknown outcomes explicitly and give retries stable IDs.","What does substitutability require from every sender?"],
 ["HLD · capacity","File upload service","Design uploads for 20,000 files per hour averaging 12 MB. Estimate average bandwidth and describe how a failed upload resumes.","About 240 GB/hour or 67 MB/s before overhead. Use object storage, short-lived upload authorization, part checksums and an idempotent finalization step.","Which peak multiplier and retention period would you ask for before sizing storage?"],
 ["Verbal ability · evidence","Which claim is supported?","After a release, median latency fell by 10% but p99 doubled. Judge the claim that all users received faster responses.","The data only describes quantiles. The median improved and the tail worsened. Individual users cannot be identified from those statistics alone.","Rewrite the claim in one sentence suitable for an incident update."]
);
export function practiceView(state, button, escape) {
  const p = state.practice,
    i = p.item || 0,
    [type, title, question, answer, follow] = exercises[i];
  const r = p.records[title] || {};
  return (
    '<div class="row"><select id="drill" aria-label="Practice exercise">' +
    exercises
      .map(
        (x, n) =>
          '<option value="' +
          n +
          '" ' +
          (i === n ? "selected" : "") +
          ">" +
          escape(p.interview ? "Exercise " + (n + 1) : x[1]) +
          "</option>",
      )
      .join("") +
    '</select><label class="check"><input type="checkbox" id="blind" ' +
    (p.interview ? "checked" : "") +
    '>Interview mode · hide topic cues</label></div><section class="panel"><small>' +
    escape(p.interview ? "Interview exercise" : type) +
    "</small><h2>" +
    escape(p.interview ? "Your prompt" : title) +
    "</h2><p>" +
    escape(question) +
    '</p><label>Your attempt<textarea id="attempt">' +
    escape(r.attempt || "") +
    "</textarea></label>" +
    button("Reveal worked answer", "reveal") +
    (r.reveal
      ? "<h3>Answer and rubric</h3><p>" +
        escape(answer) +
        "</p><p>" +
        escape(follow) +
        "</p>"
      : "") +
    '<label>Reason to revisit<input id="mistake" value="' +
    escape(r.mistake || "") +
    '"></label><label>Outcome<select id="outcome">' +
    ["Unattempted", "Needs retry", "With a hint", "Independent"]
      .map(
        (v) =>
          "<option " +
          ((r.outcome || "Unattempted") === v ? "selected" : "") +
          ">" +
          v +
          "</option>",
      )
      .join("") +
    '</select></label></section><section class="panel"><h2>Mistake notebook</h2>' +
    Object.entries(p.records)
      .filter(([, v]) => v.mistake || v.outcome === "Needs retry")
      .map(
        ([t, v]) =>
          button(
            t,
            "drill-item",
            exercises.findIndex((x) => x[1] === t),
          ) +
          " " +
          escape(v.mistake || "Retry"),
      )
      .join("<br>") +
    "</section>"
  );
}
