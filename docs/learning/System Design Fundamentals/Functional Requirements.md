### **What are functional requirements?**

Functional requirements define the specific features, operations and behaviours that a software system must provide.

In simple words: **What should the system do?**

Imagine you are building an ATM application. Its functional requirements include withdrawing money, checking account balances, verifying PINs and transferring money.

Similarly, CodeArena has its own functional requirements.

|Module|Functional requirement|
|---|---|
|Authentication|Users can register and log in|
|Authorization|Users can access role-specific resources|
|Assessment|Interviewers can create assessments|
|Code editor|Candidates can write source code|
|Execution engine|Candidates can run code|
|Online judge|The system evaluates solutions|
|Interview|Participants can join interview rooms|
|Collaboration|Participants can edit code simultaneously|
|AI|Interviewers can generate follow-up questions|
|Administration|Administrators can manage coding problems|

### **How do we write functional requirements?**

A professional requirement usually contains a unique identifier, a clear description, a priority and acceptance criteria.

Example functional requirement

**FR-006 — Code submission**

**Description:** The system shall allow authenticated candidates to submit source code for assigned coding problems.

**Actor:** Candidate

**Priority:** Must have

**Acceptance criteria:** A valid submission creates a unique submission record and becomes available for asynchronous evaluation.

We use the word **shall** to express a mandatory requirement in a formal specification.