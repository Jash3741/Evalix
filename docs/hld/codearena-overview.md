# CodeArena — High-Level Design (HLD)

**Version:** 1.0  
**Status:** Proposed  
**Architecture:** Modular Monolith + Isolated Execution Workers

## 1. Problem Statement

Traditional technical interviews often require multiple disconnected tools for coding, assessment management, evaluation, and feedback.

CodeArena aims to provide a unified platform where interviewers can create coding assessments, candidates can solve problems, and submissions can be evaluated securely and automatically.

The platform will eventually support live collaborative coding interviews, interview replay, and AI-assisted feedback.

AI will support human interviewers rather than make autonomous hiring decisions.

## 2. System Actors

| Actor | Responsibilities |
|---|---|
| Candidate | Register, solve problems, execute code, submit solutions, view results |
| Interviewer | Create assessments, assign problems, observe candidate progress |
| Administrator | Manage coding problems, users, and execution infrastructure |

## 3. Functional Requirements

**FR-01: Authentication and Authorization**
- Users can register and log in.
- The system supports Candidate, Interviewer, and Administrator roles.
- Protected endpoints enforce role-based access control.

**FR-02: Coding Problem Management**
- Administrators can create, update, and delete problems.
- Problems contain descriptions, constraints, examples, and test cases.
- Hidden test cases are not exposed to candidates.

**FR-03: Assessment Management**
- Interviewers can create assessments.
- Assessments contain selected coding problems.
- Candidates can access assessments for which they are eligible.

**FR-04: Code Editor**
- Candidates can write and edit source code.
- The editor supports syntax highlighting.

**FR-05: Code Submission**
- Candidates can submit source code.
- The system validates and stores each submission.
- Each accepted submission receives a unique identifier.

**FR-06: Code Execution**
- Submitted code executes in an isolated environment.
- Execution enforces CPU, memory, time, process, and network restrictions.
- Execution occurs outside the API server.

**FR-07: Automated Evaluation**
- Submitted solutions run against predefined test cases.
- The system produces evaluation results and verdicts.

**FR-08: Submission History**
- Candidates can view their previous submissions and results.
- Access to submission records is authorization-controlled.

## 4. Non-Functional Requirements

| Requirement | Initial design target |
|---|---|
| Security | Isolated execution, authentication, RBAC, input validation |
| Scalability | Independently scalable execution workers |
| Performance | Target p95 submission acknowledgement under 500 ms under defined normal load |
| Reliability | Persistent submission records, bounded retries, recovery mechanisms |
| Availability | Health checks, restart strategies, and redundancy where deployed |
| Maintainability | Modular backend and documented interfaces |
| Observability | Structured logs, metrics, and error monitoring |
| Capacity | Architecture should be testable against 1,000 queued submissions |

These are design targets, not measured achievements. Load testing and deployment validation will be required.

## 5. Technology Stack

| Layer          | Technology                                       |
| -------------- | ------------------------------------------------ |
| Frontend       | React.js, Vite, Monaco Editor                    |
| Backend        | Node.js, Express.js                              |
| Database       | MongoDB, Mongoose                                |
| Job Queue      | Redis, BullMQ                                    |
| Execution      | Dedicated Node.js workers and hardened sandboxes |
| Real-time      | Socket.IO                                        |
| Reverse Proxy  | Nginx                                            |
| Authentication | Secure sessions or token-based authentication    |
| Testing        | Vitest/Jest, Supertest, integration tests        |
| Deployment     | Docker-based deployment                          |

## 6. System Architecture

```mermaid
flowchart TD
    C[Candidate]
    I[Interviewer]
    A[Administrator]

    C --> FE[React Frontend]
    I --> FE
    A --> FE

    FE --> N[Nginx Reverse Proxy]
    N --> API[Express API]

    API --> AUTH[Authentication Module]
    API --> PROB[Problem Module]
    API --> ASSESS[Assessment Module]
    API --> SUB[Submission Module]

    AUTH --> DB[(MongoDB)]
    PROB --> DB
    ASSESS --> DB
    SUB --> DB

    SUB --> Q[(Redis / BullMQ)]

    Q --> W1[Execution Worker 1]
    Q --> W2[Execution Worker 2]

    W1 --> S1[Isolated Sandbox]
    W2 --> S2[Isolated Sandbox]

    W1 --> DB
    W2 --> DB

    API <--> RT[Socket.IO]
```

The diagram represents logical dependencies. Workers must have narrowly scoped database access and must not expose database credentials to candidate code.

## 7. Component Responsibilities

### React Frontend

- Render candidate, interviewer, and administrator interfaces.
- Provide the coding editor.
- Send API requests.
- Display submission status and evaluation results.

### Express Backend

- Authenticate users.
- Enforce authorization.
- Validate API requests.
- Execute business logic.
- Manage assessment and submission records.
- Publish execution jobs.

### MongoDB

Stores users, problems, assessments, submissions, and evaluation results.

### Redis and BullMQ

- Manage asynchronous execution jobs.
- Deliver work to available workers.
- Support retry and concurrency policies.

### Execution Workers

- Consume execution jobs.
- Retrieve authorized execution inputs.
- Start restricted sandboxes.
- Collect evaluation results.
- Update submission state.

### Sandboxes

Execute untrusted code with resource restrictions and isolation from application infrastructure.

### Socket.IO

Supports live interview sessions and real-time communication in later phases.

## 8. Code Submission Workflow

1. Candidate submits source code.
2. Express authenticates the candidate.
3. The backend validates the submission and checks eligibility.
4. The backend creates a submission record with `queued` status.
5. The backend publishes a job to BullMQ.
6. The API returns `202 Accepted` after successful job publication.
7. An execution worker consumes the job.
8. The worker changes the submission status to `running`.
9. The worker executes the solution in a restricted sandbox.
10. The worker evaluates test cases.
11. The result is persisted in MongoDB.
12. The candidate retrieves the result using a status endpoint.

If job publication fails, the API must not claim that processing has been successfully queued. Recovery and reconciliation will be designed in a later phase.

## 9. Security Architecture

- All production client-to-server communication uses HTTPS.
- Authentication is required for protected operations.
- RBAC is enforced on the backend.
- Hidden test cases are never returned by candidate-facing endpoints.
- Untrusted code never runs in the Express process.
- Execution sandboxes use strict resource and network controls.
- Secrets are managed outside source code.
- Execution workers receive only the permissions they require.
- API inputs are validated and rate-limited.
- Sensitive data is excluded from application logs.

## 10. Scalability Strategy

### Horizontal API Scaling

Multiple stateless Express API instances can be placed behind a load balancer.

### Worker Scaling

Multiple execution workers can consume jobs from the same queue.

### Database Optimization

Use appropriate indexes, pagination, query optimization, and connection pooling.

### Queue Backpressure

Control submission rates and execution concurrency to prevent infrastructure overload.

## 11. Failure Scenarios

| Failure                     | Expected handling                                            |
| --------------------------- | ------------------------------------------------------------ |
| Invalid authentication      | Reject with 401                                              |
| Insufficient permissions    | Reject with 403                                              |
| Invalid source code request | Reject with 400                                              |
| Redis unavailable           | Report temporary failure and preserve recoverable state      |
| Worker crashes              | Recover or retry according to job policy                     |
| Code exceeds time limit     | Terminate execution and record TLE verdict                   |
| Code exceeds memory limit   | Terminate execution and record memory-limit verdict          |
| MongoDB unavailable         | Return a controlled service error                            |
| Duplicate job delivery      | Prevent duplicate finalization through idempotent processing |
| API instance crashes        | Route traffic to another healthy instance if available       |

## 12. Architectural Risks

1. MongoDB write succeeds but queue publication fails.
2. Redis data loss or queue corruption.
3. Duplicate job delivery.
4. Worker crash during execution.
5. Sandbox escape or resource exhaustion.
6. Database overload during peak submission traffic.
7. Inconsistent submission state after retries.

These risks will be addressed progressively through implementation, testing, and architecture refinement.

## 13. Future Scope

- Multiple programming languages.
- Live interview rooms.
- Collaborative code editing.
- Interview replay.
- AI interviewer copilot.
- AI-generated assessments.
- Advanced monitoring dashboards.
- Adaptive problem recommendations.
- Organization-level analytics.

Autonomous AI hiring decisions remain outside the intended scope.