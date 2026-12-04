# High-Level Design and Low-Level Design

#system-design #backend #codearena #phase-00

## 1. Definitions

**HLD:** Describes the overall system architecture, major components, communication and design decisions.

**LLD:** Describes the internal implementation of components, including APIs, schemas, interfaces, algorithms and state transitions.

## 2. Why this matters

System design translates requirements into an architecture that can be implemented, tested, operated and evolved.

## 3. HLD vs LLD

|HLD|LLD|
|---|---|
|System-wide|Component-specific|
|What and why|How|
|Architecture and infrastructure|Modules, APIs and data models|
|Broad design trade-offs|Detailed implementation decisions|

## 4. Architecture patterns

- Monolith
    
- Modular monolith
    
- Microservices
    

## 5. CodeArena architecture decision

Use a modular Express backend for business functionality and a separately isolated execution subsystem.

**Why:** Lower operational complexity, clear module boundaries and safer handling of untrusted code.

## 6. Diagrams to practice

- Component diagram
    
- Sequence diagram
    
- Data-flow diagram
    
- Entity-relationship diagram
    
- State machine diagram
    

## 7. LLD example — Submission module

- Route: POST /api/v1/submissions
    
- Authentication: Required
    
- Authorization: Candidate must be eligible
    
- Initial status: queued
    
- Processing: BullMQ job
    
- Execution: Dedicated isolated worker
    
- Final result: Stored in MongoDB
    

## 8. Common mistakes

- Overengineering with microservices
    
- Mixing HTTP handling and business logic
    
- Ignoring failure scenarios
    
- Exposing hidden test cases
    
- Running untrusted code in the API process
    
- Failing to define valid state transitions
    
- Treating the first architecture diagram as final
    

## 9. Interview questions

1. HLD vs LLD?
    
2. Monolith vs microservices?
    
3. Why modular monolith?
    
4. What is a sequence diagram?
    
5. How would you design a submission system?
    
6. How would you handle queue failures?
    

## 10. My experiments and observations

Write your own observations here.

## 11. Personal learning

Explain the CodeArena architecture in your own words.

## 12. Related notes

- [[Client-Server Architecture]]
    
- [[Functional and Non-functional Requirements]]
    
- [[Scalability]]
    
- [[Reliability]]
    
- [[Database Design]]
    
- [[Distributed Systems]]