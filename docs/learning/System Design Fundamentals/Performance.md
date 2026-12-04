## **6. Performance**

Performance describes how efficiently a system completes operations under a specified workload.

Performance is measured using metrics such as response time, latency, throughput, CPU utilization, memory consumption and error rate.

For example, suppose the CodeArena problem-list API takes two seconds to respond because MongoDB scans an entire collection.

Adding an appropriate index might significantly reduce query execution time.

### **Example database query optimization**

Without index

**1800** **ms**

With index

**35** **ms**

# **51.4x faster**

Illustrative example. Actual improvements depend on the query, dataset, index and hardware.

Performance and scalability are related but different. A fast application under light traffic is not necessarily scalable under heavy traffic.