## **14. Maintainability**

Maintainability is the ease with which developers can understand, modify, test and extend a software system.

Compare these two backend structures.

**Unstructured backend**

```
backend/
├── server.js
├── routes.js
├── functions.js
├── utils.js
└── config.js
```

**Modular backend**

```
backend/
├── src/
│   ├── modules/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── problems/
│   │   └── submissions/
│   └── config/
├── tests/
└── docs/
```

A modular structure helps us separate responsibilities. However, folder structure alone does not guarantee maintainability.

We will learn separation of concerns, SOLID principles, loose coupling, high cohesion, design patterns, automated testing and dependency injection in future phases.