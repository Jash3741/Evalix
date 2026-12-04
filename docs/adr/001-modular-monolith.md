# ADR-001: Modular Monolith with Separate Execution Workers

**Status:** Accepted for initial implementation  
**Date:** 2026-11-21  
**Project:** CodeArena

## 1. Context

CodeArena is a technical hiring platform supporting candidate authentication, coding assessments, code submissions, automated evaluation, and future live interviews.

The system must be maintainable, scalable, secure, and practical for an initial small-team implementation.

Executing untrusted candidate code introduces significant security and resource-isolation requirements.

We need to choose an architecture that supports incremental development without unnecessary operational complexity.

## 2. Options Considered

### Option A — Traditional Monolith

All application functionality runs in one backend deployment, potentially including execution logic.

**Advantages:**
- Simple development.
- Easy deployment.
- Minimal infrastructure.

**Disadvantages:**
- Risk of tightly coupled modules.
- Limited independent scaling.
- Unsafe if untrusted code runs inside the API process.

### Option B — Full Microservices

Authentication, assessments, submissions, interviews, and execution run as independently deployed services.

**Advantages:**
- Independent deployment.
- Independent scaling.
- Clear service ownership.

**Disadvantages:**
- Higher infrastructure complexity.
- More network communication.
- Distributed consistency challenges.
- Increased debugging and monitoring effort.
- Greater operational cost.

### Option C — Modular Monolith + Separate Execution Workers

Business functionality runs in a modular Express backend.

Untrusted code execution runs in separately deployed workers using hardened sandbox environments.

**Advantages:**
- Clear internal module boundaries.
- Simpler initial development.
- Easier integration testing.
- Lower operational overhead than full microservices.
- Independent scaling of execution workers.
- Separation of untrusted code execution from the API.

**Disadvantages:**
- Business modules share a deployment lifecycle.
- Some API scaling is coarse-grained.
- Queue and worker infrastructure still introduce distributed-systems complexity.

## 3. Decision

We will adopt **Option C: Modular Monolith + Separate Execution Workers**.

The initial architecture will include:

- React frontend.
- Modular Express backend.
- MongoDB.
- Redis and BullMQ.
- Dedicated execution workers.
- Hardened execution sandboxes.

Socket.IO, AI integrations, and advanced observability will be introduced in later phases.

## 4. Rationale

This architecture offers a practical balance between maintainability, operational simplicity, scalability, and security.

It allows the project to begin with well-defined business modules while isolating its most resource-intensive and security-sensitive subsystem.

It also supports future architectural evolution without requiring premature service decomposition.

## 5. Consequences

### Positive

- Faster initial development.
- Easier local testing.
- Clear business module organization.
- Reduced deployment complexity.
- Execution workers can scale independently.
- Easier onboarding for future contributors.

### Negative

- Changes to one backend module may require redeploying the API.
- Shared backend resources can create contention.
- Module boundaries require discipline.
- Queue consistency and worker recovery still require careful design.

## 6. Rules for Implementation

1. Each business module has a defined responsibility.
2. Modules should interact through explicit interfaces.
3. Controllers should not contain core business logic.
4. Services should not depend unnecessarily on Express objects.
5. Database access should be encapsulated.
6. Untrusted code must never execute inside the Express API process.
7. Workers must not expose application secrets to sandboxes.
8. Every asynchronous workflow must define failure and recovery behavior.

## 7. When to Reconsider This Decision

We will revisit the architecture if:

- A business module requires independent scaling.
- Deployment coupling becomes a significant bottleneck.
- Team ownership requires independent release cycles.
- Reliability requirements demand stronger isolation.
- Performance measurements demonstrate the need for service separation.

Any migration to microservices should be justified by evidence rather than architectural fashion.

## 8. Final Decision Summary

**Selected:** Modular Monolith + Isolated Execution Workers.

**Primary reason:** Maintainable initial architecture with independent execution scaling and appropriate separation of untrusted code.

**Future direction:** Evolve architecture incrementally based on measured requirements.