# Evalix

An AI-assisted technical interviewing and coding assessment platform built with production-grade backend engineering and system design principles.

## Features

- Candidate, interviewer and administrator dashboards
- Authentication and role-based access control
- Coding problem management
- Technical assessments
- Online code editor
- Secure code execution
- Automated test-case evaluation
- Real-time collaborative interviews
- AI-assisted interview feedback

## Technology Stack

### Frontend

- React.js
- Vite
- Monaco Editor
- Socket.IO Client

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- Redis
- BullMQ
- Socket.IO

### Infrastructure

- Docker
- Nginx
- GitHub Actions

## Repository Structure

| Directory | Responsibility |
|---|---|
| frontend/ | React application |
| backend/ | Backend APIs and business logic |
| docs/ | Requirements and architecture documentation |
| .github/ | CI/CD workflows and pull request templates |

## Architecture

Evalix follows a monorepo repository strategy with independently runnable frontend and backend applications.

The backend follows a modular monolith architecture with a separately deployed code execution subsystem planned for later phases.

Untrusted candidate code must never execute inside the API server.

## Development Workflow

- GitHub Flow
- Conventional Commits
- Short-lived feature branches
- Pull requests
- Automated testing

## Project Status

Under active development.

## Documentation

- Functional and non-functional requirements
- High-Level Design
- Low-Level Design
- Architecture Decision Records