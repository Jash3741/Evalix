# Client-Server Architecture

#backend #networking #system-design #phase-00

chat link : [Project 03 Curriculum Plan](https://chatgpt.com/c/6afd8719-48b8-83ec-939e-e1d558ecb874)
## 1. Definition

Client-server architecture is a computing model where clients request services or resources and servers process requests and provide responses.

## 2. Components

- Client
    
- Server
    
- Network
    
- Communication protocol
    

## 3. Request lifecycle

1. URL parsing
    
2. DNS resolution
    
3. Transport connection establishment
    
4. TLS handshake for HTTPS
    
5. HTTP request
    
6. Middleware
    
7. Business logic
    
8. Database interaction
    
9. HTTP response
    
10. Client rendering
    

Some networking steps may be skipped when cached information or existing connections are reused.

## 4. Architecture diagram

```
flowchart LR
    A[React Client] -->|HTTP Request| B[Express API]
    B --> C[Business Logic]
    C --> D[(MongoDB)]
    D --> C
    C --> B
    B -->|HTTP Response| A
```

## 5. Networking concepts

- IP address: Identifies a network interface.
    
- Port: Identifies a transport endpoint.
    
- DNS: Resolves domain names to records such as IP addresses.
    
- TCP: Reliable, ordered byte-stream transport.
    
- UDP: Connectionless, best-effort datagram transport.
    
- HTTP: Application-layer request-response protocol.
    
- HTTPS: HTTP protected using TLS.
    

## 6. HTTP methods

GET, POST, PUT, PATCH, DELETE, HEAD and OPTIONS.

## 7. HTTP status codes

- 1xx: Informational
    
- 2xx: Successful
    
- 3xx: Redirection
    
- 4xx: Client error
    
- 5xx: Server error
    

## 8. Stateful vs Stateless

Stateful servers retain interaction state that subsequent requests depend on.

Stateless API instances do not depend on locally retained session state from previous requests.

Stateless architecture simplifies horizontal scaling.

## 9. Architecture types

- Two-tier architecture
    
- Three-tier architecture
    
- N-tier architecture
    

## 10. Proxy servers

Forward proxy: Acts on behalf of clients.

Reverse proxy: Acts on behalf of servers.

Load balancer: Distributes incoming traffic across available server instances.

## 11. Communication models

Synchronous: The workflow waits for the operation result.

Asynchronous: The request can be acknowledged before background processing finishes.

## 12. Application in CodeArena

- React: Presentation
    
- Express: Business logic
    
- MongoDB: Persistent data
    
- Nginx: Reverse proxy
    
- Redis and BullMQ: Asynchronous job processing
    
- Socket.IO: Real-time communication
    
- Workers and sandboxes: Isolated code execution
    

## 13. Common mistakes

- Trusting frontend validation
    
- Exposing databases publicly
    
- Confusing CORS with authentication
    
- Executing untrusted code on the API server
    
- Using incorrect HTTP status codes
    
- Storing critical session state only in process memory
    
- Performing long-running work inside normal request handlers
    

## 14. Related concepts

- [[Scalability]]
    
- [[Latency]]
    
- [[Throughput]]
    
- [[Availability]]
    
- [[Security]]
    
- [[DNS]]
    
- [[TCP and UDP]]
    
- [[HTTP and HTTPS]]
    
- [[Load Balancing]]
    

## 15. Experimental observations

Record actual results from the practical experiments.

## 16. Personal learnings

Explain the client-server request lifecycle in your own words.