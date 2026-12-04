## **11. Fault tolerance**

- Fault tolerance is the ability of a system to continue providing its required functionality when certain components fail.

- To implement this properly, we will need job retries, stalled-job detection, idempotency, timeouts and recovery mechanisms.

- Retries alone do not guarantee reliability. A worker might crash after storing a result but before acknowledging the job. The next worker must handle that duplicate execution safely.