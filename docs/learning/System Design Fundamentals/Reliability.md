## **10. Reliability**

Reliability is the ability of a system to perform its intended functions correctly and consistently over a specified period under specified conditions.

A system can be available but unreliable.

For example, CodeArena's API is online and accepts code submissions. However, some submissions disappear without being evaluated.

The system is accessible, but it is not reliable.

|Availability|Reliability|
|---|---|
|Is the system accessible?|Is the system working correctly?|
|Service uptime|Dependable system behaviour|
|API is responding|Submissions are processed correctly|
|Interview room opens|Interview session behaves correctly|

In CodeArena, reliable processing means accepted submissions should not silently disappear, evaluation verdicts should be correct, and retried jobs should not produce duplicate final records.