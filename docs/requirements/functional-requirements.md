# CodeArena — Non-functional Requirements

## 1. Performance

- NFR-001: Standard REST API endpoints should achieve P95 latency below 200 ms under the baseline load test, excluding long-running operations.
- NFR-002: Real-time collaborative updates should achieve P95 propagation latency below 250 ms under defined network and load conditions.
- NFR-003: Valid submissions should receive an acknowledgement within 500 ms at P95 under the baseline workload.

## 2. Scalability

- NFR-004: The execution system shall support horizontal worker scaling.
- NFR-005: The system should handle a burst of 1,000 queued code submissions without silently losing acknowledged submissions.
- NFR-006: API instances should support horizontal scaling.

## 3. Availability

- NFR-007: The production-oriented API shall target 99.9% monthly availability as a learning objective.
- NFR-008: Individual execution worker failures shall not cause the entire API service to become unavailable.

## 4. Reliability

- NFR-009: Acknowledged submissions shall not silently disappear.
- NFR-010: Retried jobs shall not create duplicate final submission records.
- NFR-011: Eligible infrastructure failures shall support bounded retries.
- NFR-012: Execution failures shall be classified separately from candidate solution errors.

## 5. Security

- NFR-013: Passwords shall be stored using an appropriate password hashing algorithm.
- NFR-014: Protected resources shall require authentication and authorization.
- NFR-015: Untrusted candidate code shall execute only in dedicated isolated execution infrastructure.
- NFR-016: Execution environments shall enforce CPU, memory, process and time limits.
- NFR-017: Execution environments shall deny network access by default.
- NFR-018: Public APIs shall enforce appropriate rate limits.
- NFR-019: Sensitive communication in deployed environments shall use TLS.
- NFR-020: Hidden test cases and credentials shall be protected from unauthorized access.

## 6. Consistency

- NFR-021: Assessment authorization and deadline checks shall use authoritative state.
- NFR-022: Submission finalization shall prevent conflicting final verdicts.
- NFR-023: Collaborative document state shall converge after updates are delivered.

## 7. Durability

- NFR-024: Acknowledged submission records shall survive application process restarts.
- NFR-025: Critical persistent data shall have a documented backup and restoration procedure.

## 8. Maintainability

- NFR-026: The backend shall follow a modular architecture with separation of concerns.
- NFR-027: Public REST APIs shall be documented.
- NFR-028: Critical business workflows shall have automated tests.
- NFR-029: Significant architectural decisions shall be documented using ADRs.

## 9. Observability

- NFR-030: The system shall provide structured application logs.
- NFR-031: Execution jobs shall have traceable identifiers.
- NFR-032: The system shall expose metrics for API latency, error rates, queue depth and execution worker health.

## 10. Privacy and Responsible AI

- NFR-033: Candidate information shall be accessible only to authorized parties.
- NFR-034: AI-generated assessments and evaluations shall support human review.
- NFR-035: Sensitive candidate data shall be minimized when communicating with external AI providers.
- NFR-036: Interview recordings, if introduced, shall require appropriate consent and access controls.

## Measurement Notes

All numerical performance, availability and scalability targets are proposed engineering objectives, not achieved benchmarks.

Each load test shall document its hardware, workload, concurrency, dataset, network conditions and measurement methodology.