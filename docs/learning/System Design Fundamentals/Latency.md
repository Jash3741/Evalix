## **7. Latency**

Latency is the delay between initiating an operation and reaching a defined response or outcome.

For an HTTP API, we will commonly measure end-to-end request-response latency.

### **Components of latency**

### **Latency calculator**

Network delay

**150** **ms**

Application processing

**160** **ms**

Database query

**190** **ms**

Queue waiting

**170** **ms**

Total end-to-end latency

## **670** **ms**

This model assumes the operations occur sequentially without overlapping.

### **Understanding P50, P95 and P99 latency**

Average latency alone can hide slow requests.

Imagine your API processes 100 requests.

Average latency

# **265 ms**

P50 (Median)

# **100 ms**

P95 latency

# **500 ms**

P99 latency

# **3,000 ms**

Percentiles calculated using the nearest-rank method.

P95 latency of 500 ms means at least 95% of the measured requests completed within 500 ms.

P99 helps us understand the experience of users encountering unusually slow responses.

For CodeArena, our proposed real-time collaboration target is **P95 latency below 250 ms** under defined test conditions.