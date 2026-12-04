## **8. Throughput**

Throughput is the amount of work a system completes per unit of time.

Common measurements include requests per second (RPS), transactions per second (TPS), messages per second and execution jobs per second.

***Throughput = completed operation / Time***

For example, if CodeArena evaluates 600 submissions in 60 seconds:

Throughput = 600/60= 10 jobs/sec 

### **Latency vs throughput**

|Latency|Throughput|
|---|---|
|Time to complete an operation|Operations completed per unit time|
|Measured in ms or seconds|Measured in operations/sec|
|Lower is generally better|Higher is generally better|
|Individual operation experience|Overall processing capacity|

A code execution system can have high throughput while individual submissions still experience high latency due to queue waiting.