## **16. Service-level terminology**

These three concepts are important in production backend engineering and Site Reliability Engineering (SRE).

# **SLI**

**Service Level Indicator**

A quantitative measurement of service behaviour.

Example: Percentage of successful API requests.

# **SLO**

**Service Level Objective**

A target value for a service level indicator over a defined period.

Example: 99.9% of eligible API requests should succeed over 30 days.

# **SLA**

**Service Level Agreement**

An agreement with customers defining service commitments and consequences if those commitments are not met.

Example: A contractual availability commitment with service credits.

### **Error budget**

An error budget represents the amount of failure permitted by an SLO.