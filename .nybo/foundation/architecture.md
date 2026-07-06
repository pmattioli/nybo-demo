# Architecture — an-app-for

## Stack

```mermaid
graph TD
  Browser([Browser]) --> FE
  FE["express"] --> API
  API["Node.js"] --> DB
  DB[("Database")]
```

## Data Model

```mermaid
erDiagram
  Task {
    string id
  }
```

## Key Decisions

- File structure: feature-based
- Error handling: Result pattern
- Auth model: RBAC
