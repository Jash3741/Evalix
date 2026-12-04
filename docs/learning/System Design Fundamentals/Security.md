## **15. Security**

Security protects the system and its data from unauthorized access, modification, disclosure and abuse.

This is particularly important for CodeArena because it executes untrusted source code.

### **The CIA triad**

|Security threat|Proposed protection|
|---|---|
|Password theft|Argon2id or bcrypt password hashing|
|Unauthorized access|RBAC and resource-level authorization|
|NoSQL injection|Input validation and safe queries|
|API abuse|Rate limiting|
|Infinite loops|Execution time limits|
|Memory exhaustion|Memory limits|
|Malicious candidate code|Hardened sandbox isolation|
|Hidden test-case leakage|Server-side access controls|
|Sensitive data exposure|Encryption and data minimization|
|AI prompt injection|Restricted AI capabilities and human review|

### **Why architecture matters for security**

Unsafe architecture

Proposed secure architecture

Separate execution infrastructure, restricted permissions, resource limits and layered isolation reduce the attack surface.

Docker alone is not a complete security boundary for arbitrary hostile code. We will study sandbox hardening and stronger isolation technologies in the execution engine phase.