Non-functional requirements define the quality attributes and operating constraints of a software system.

In simple words: **How well should the system work, and under what constraints?**

Consider two implementations of CodeArena. Both provide identical features but operate differently.

**System A**

API response time

# **5 sec**

Concurrent users

# **50**

Availability

# **95%**

Code execution

API server

**System B**

API response time

# **100 ms**

Concurrent users

# **5,000**

Availability

# **99.9%**

Code execution

Isolated hosts

Hypothetical systems for illustration, not actual CodeArena benchmarks.

Both systems may satisfy the same functional requirements, but System B has better quality characteristics.

This is where system design and advanced backend engineering become important.

## **4. Functional vs non-functional requirements**

|Factor|Functional|Non-functional|
|---|---|---|
|Focus|Features|Quality and constraints|
|Describes|What the system does|How well it operates|
|Example|Submit code|Handle submission bursts|
|Example|Login|Secure password storage|
|Testing|Functional testing|Performance and security testing|
|Design impact|Business logic|Architecture and infrastructure|