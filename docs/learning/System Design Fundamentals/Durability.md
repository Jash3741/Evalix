## **13. Durability**

Durability means that successfully committed data survives failures covered by the system's durability guarantees.

Consider a candidate who submits a coding solution. Immediately after the submission is acknowledged, the API server crashes.

The candidate should not lose the accepted submission.

In CodeArena, we will use MongoDB for persistent submission records and configure Redis persistence and recovery according to our queue reliability requirements.

Persistent storage is not indestructible. Backups, replication and appropriate write acknowledgement policies are also important.