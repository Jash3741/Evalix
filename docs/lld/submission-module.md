# CodeArena — Submission Module LLD

**Version:** 1.0  
**Status:** Proposed  
**Module:** Submissions

## 1. Module Objective

The Submission Module allows authenticated and authorized candidates to submit solutions for evaluation.

The module is responsible for:

- Validating submission requests.
- Verifying candidate eligibility.
- Persisting submission records.
- Publishing execution jobs.
- Providing submission status and history.
- Coordinating with the execution subsystem.

The module does not execute untrusted code directly.

## 2. API Design

### API 1 — Create Submission

**Endpoint:** `POST /api/v1/submissions`

**Authentication:** Required

**Authorized role:** Candidate

Request body:

```json
{
  "problemId": "507f1f77bcf86cd799439011",
  "language": "javascript",
  "sourceCode": "console.log(10 + 20);"
}
```

Successful response:

**HTTP 202 Accepted**

```json
{
  "success": true,
  "data": {
    "submissionId": "507f191e810c19729de860ea",
    "status": "queued"
  }
}
```

### API 2 — Get Submission

**Endpoint:** `GET /api/v1/submissions/:submissionId`

**Authentication:** Required

Response:

```json
{
  "success": true,
  "data": {
    "submissionId": "507f191e810c19729de860ea",
    "status": "completed",
    "verdict": "accepted",
    "executionTimeMs": 45,
    "memoryUsedKb": 2048
  }
}
```

A candidate may retrieve only submissions they are authorized to access.

### API 3 — Get Submission History

**Endpoint:** `GET /api/v1/submissions?page=1&limit=10`

Response:

```json
{
  "success": true,
  "data": {
    "submissions": [],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 0
    }
  }
}
```

Pagination values are illustrative.

## 3. Validation Rules

| Field | Validation |
|---|---|
| problemId | Required, valid MongoDB ObjectId |
| language | Required, supported language |
| sourceCode | Required, non-empty string |
| sourceCode length | Configurable maximum size |
| assessmentId | Required for assessment-specific submissions |
| candidateId | Derived from authentication context |

Additional checks:

- Candidate must have permission to access the problem.
- Assessment must be active if applicable.
- Submission deadline must not have passed.
- Submission rate limits must be enforced.
- Hidden test cases must not be exposed.

## 4. Database Schema

Collection: `submissions`

```javascript
const submissionSchema = new mongoose.Schema(
  {
    candidateId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },

    problemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Problem",
      required: true,
      index: true
    },

    assessmentAttemptId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "AssessmentAttempt"
    },

    language: {
      type: String,
      required: true
    },

    sourceCode: {
      type: String,
      required: true
    },

    status: {
      type: String,
      enum: ["queued", "running", "completed", "failed"],
      default: "queued",
      index: true
    },

    verdict: {
      type: String,
      enum: [
        "accepted",
        "wrong_answer",
        "time_limit_exceeded",
        "memory_limit_exceeded",
        "runtime_error",
        "compilation_error"
      ],
      default: null
    },

    executionTimeMs: {
      type: Number,
      default: null
    },

    memoryUsedKb: {
      type: Number,
      default: null
    },

    completedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);
```

Suggested indexes:

- `{ candidateId: 1, createdAt: -1 }` for candidate history.
- `{ assessmentAttemptId: 1, createdAt: -1 }` for assessment submissions, if needed.

The schema will be extended for retries, execution attempts, snapshots, and detailed results.

## 5. Submission Status Lifecycle

```mermaid
stateDiagram-v2
    [*] --> queued
    queued --> running
    running --> completed
    running --> queued: Retry
    running --> failed
    queued --> failed: Retry exhausted
    completed --> [*]
    failed --> [*]
```

### Status Definitions

| Status | Meaning |
|---|---|
| queued | Submission is waiting for execution |
| running | Worker is processing the submission |
| completed | Evaluation completed and a verdict is available |
| failed | Infrastructure or processing failure prevented completion |

A Wrong Answer result is represented as `completed` with verdict `wrong_answer`, not as an infrastructure failure.

## 6. Module Structure

```text
src/
└── modules/
    └── submissions/
        ├── submission.routes.js
        ├── submission.controller.js
        ├── submission.service.js
        ├── submission.repository.js
        ├── submission.model.js
        ├── submission.validation.js
        └── submission.errors.js
```

## 7. Controller Responsibilities

The controller:

1. Receives the HTTP request.
2. Reads validated input.
3. Obtains candidate identity from authentication middleware.
4. Calls the submission service.
5. Returns the correct HTTP response.
6. Delegates errors to centralized error handling.

The controller should not contain database queries or code execution logic.

## 8. Service Responsibilities

The service:

1. Checks candidate eligibility.
2. Confirms the problem exists.
3. Validates supported language.
4. Checks assessment availability if applicable.
5. Creates the submission record.
6. Publishes the execution job through a queue adapter.
7. Handles publication failures.
8. Returns submission metadata.

The service owns the business rules of submission creation.

## 9. Repository Responsibilities

The repository provides persistence operations such as:

- `createSubmission(data)`
- `findSubmissionById(id)`
- `findSubmissionsByCandidate(candidateId, pagination)`
- `markSubmissionRunning(id, attemptId)`
- `completeSubmission(id, result)`
- `failSubmission(id, reason)`

State-changing operations should use conditional updates where necessary to prevent invalid transitions.

## 10. Queue Job Payload

Example BullMQ job data:

```json
{
  "submissionId": "507f191e810c19729de860ea",
  "problemId": "507f1f77bcf86cd799439011",
  "language": "javascript"
}
```

The worker retrieves the authorized execution inputs using the submission identifier.

The job payload should avoid unnecessarily duplicating source code, secrets, or hidden test cases.

## 11. Worker Processing Logic

```text
1. Receive execution job.
2. Load submission.
3. Verify submission is eligible for processing.
4. Atomically claim the execution attempt.
5. Retrieve problem and test-case data.
6. Prepare isolated execution environment.
7. Execute code under resource limits.
8. Collect outputs and execution metrics.
9. Compare outputs against expected results.
10. Persist verdict and execution metrics.
11. Mark submission completed.
12. Clean up execution environment.
```

If the worker crashes, recovery logic must determine whether the job should be retried and ensure stale attempts cannot overwrite newer results.

## 12. Error Handling

| Scenario | HTTP / system behavior |
|---|---|
| Missing authentication | 401 |
| Candidate lacks permission | 403 |
| Invalid ObjectId | 400 |
| Problem not found | 404 |
| Unsupported language | 400 |
| Assessment expired | 409 |
| Submission rate limit exceeded | 429 |
| Queue unavailable | Controlled 503 or recoverable pending state |
| Worker execution timeout | Completed with TLE verdict |
| Worker infrastructure failure | Retry or mark failed according to policy |

Queue publication failure requires explicit recovery logic because a database record may already exist.

## 13. Sequence Diagram

```mermaid
sequenceDiagram
    actor Candidate
    participant Controller
    participant Service
    participant Repository
    participant Queue
    participant Worker
    participant Sandbox

    Candidate->>Controller: POST /submissions
    Controller->>Service: createSubmission()
    Service->>Service: Validate eligibility
    Service->>Repository: createSubmission()
    Repository-->>Service: Submission ID
    Service->>Queue: addJob()
    Queue-->>Service: Job accepted
    Service-->>Controller: Submission metadata
    Controller-->>Candidate: 202 Accepted

    Worker->>Queue: Claim job
    Queue-->>Worker: Submission ID
    Worker->>Repository: Mark running
    Worker->>Sandbox: Execute code
    Sandbox-->>Worker: Execution result
    Worker->>Repository: Save verdict
```

## 14. Test Cases

### Unit Tests

- Reject missing problemId.
- Reject invalid ObjectId.
- Reject unsupported language.
- Reject empty source code.
- Reject unauthorized candidate.
- Create a submission with `queued` status.
- Publish a job with the expected submission ID.
- Handle queue publication failure.
- Reject invalid status transitions.

### Integration Tests

- Authenticated candidate can create a submission.
- Unauthenticated request receives 401.
- Unauthorized request receives 403.
- Candidate cannot access another candidate's private submission.
- Submission is persisted correctly.
- Queue receives a valid execution job.
- Submission history returns only authorized records.
- Pagination behaves correctly.

### Worker Tests

- Correct solution produces Accepted.
- Incorrect solution produces Wrong Answer.
- Infinite loop produces Time Limit Exceeded.
- Excessive memory use produces Memory Limit Exceeded.
- Worker crash triggers recovery behavior.
- Duplicate jobs do not produce conflicting final results.

## 15. Important Design Risks

- Database and queue consistency.
- Duplicate job delivery.
- Concurrent workers processing one submission.
- Stale worker overwriting a final result.
- Execution sandbox compromise.
- Hidden test-case disclosure.
- Large source-code payloads.
- Unbounded queue growth.

## 16. Future Improvements

- Idempotency keys.
- Transactional outbox or reconciliation.
- Execution-attempt tracking.
- Dead-letter or terminal-failure handling.
- Submission cancellation.
- More granular result storage.
- Real-time result notifications.
- Distributed tracing.
- Worker autoscaling.