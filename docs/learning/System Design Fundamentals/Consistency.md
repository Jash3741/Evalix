## **12. Consistency**

Consistency concerns the rules governing valid data and which versions of data different users or components can observe.

In distributed systems, we often discuss strong consistency and eventual consistency.

### **Strong consistency**

For a linearizable system, a read performed after a successful write observes that write or a newer one.

### **Eventual consistency**

If no new updates occur, replicas are expected to eventually converge to the same value.

### **Application in CodeArena**

|Feature|Consistency requirement|
|---|---|
|Assessment permissions|Authoritative, up-to-date authorization|
|Assessment deadlines|Authoritative deadline validation|
|Final submission verdict|Correct and unambiguous result|
|Dashboard statistics|Eventual consistency acceptable|
|Historical analytics|Eventual consistency acceptable|
|Collaborative code editor|Eventual convergence of document state|

Different parts of the same application can require different consistency guarantees.

We will study this topic in greater depth when we learn replication, distributed systems and CRDTs.