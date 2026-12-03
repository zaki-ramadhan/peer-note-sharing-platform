---
trigger: always_on
---

# ENGINEERING & CODE QUALITY STANDARDS

## 1. Core Engineering Principles

- **Architecture:** SOLID, SRP, SoC, SSOT, Feature-Based Architecture, Clear Separation of Concerns.
- **Code Quality:** DRY, KISS, YAGNI, Clean Code, High Cohesion, Low Coupling.
- **Modularity:** Modular Architecture, Reusability, Composition over Inheritance, Explicit Dependencies.
- **Maintainability:** Anti-God File, Anti-God Component, Anti-God Service, Consistent Naming, Clear Abstraction Boundaries.
- **Reliability:** Type Safety, Defensive Programming, Fail Fast, Fault Tolerance, Edge Case Handling, Consistent Error Handling.
- **Testing:** Testability, Unit Testing, Integration Testing, Regression Testing, Security Testing.
- **Security:** Secure by Design, Least Privilege, Defense in Depth, Input Validation, Authentication, Authorization, Secrets Management, OWASP Best Practices.
- **Performance:** Efficient Resource Usage, Query Optimization, Avoid Unnecessary Re-renders, Evidence-Based Optimization, Performance Monitoring.
- **Data Integrity:** SSOT, Referential Integrity, Atomic Transactions, Idempotency, Concurrency Safety, Database Constraints, Safe Database Migrations.
- **Observability:** Structured Logging, Error Tracking, Monitoring, Traceability.

## 2. Implementation Rules

1. Prioritize simple, readable, maintainable, and efficient solutions over unnecessary abstractions.
2. Maximize reusability without forcing unrelated logic into generic utilities.
3. Keep components, hooks, services, utilities, and modules focused on their respective responsibilities.
4. Avoid God Files, God Components, God Hooks, God Services, duplicated logic, circular dependencies, and unnecessary coupling.
5. Maintain clear boundaries between UI, business logic, data access, and infrastructure.
6. Reuse existing architecture, utilities, types, dependencies, and conventions before creating new ones.
7. Handle loading, error, empty, success, and edge-case states explicitly.
8. Preserve existing functionality, data integrity, and backward compatibility unless changes are explicitly required.
9. Validate and sanitize inputs at appropriate system boundaries. Never rely solely on client-side validation for security.
10. Enforce authentication, authorization, and least-privilege access at the appropriate server-side boundaries.
11. Protect sensitive information, credentials, tokens, and environment variables. Never expose secrets in client-side code or logs.
12. Add appropriate tests for new logic, critical business rules, security boundaries, and regression-prone changes.
13. Ensure database operations maintain atomicity, consistency, and concurrency safety where required.
14. Design database migrations to minimize downtime, data loss, and breaking changes.
15. Avoid premature optimization, overengineering, unnecessary dependencies, and speculative abstractions.
16. Measure performance before optimizing. Prioritize improvements based on actual bottlenecks and measurable impact.
17. Implement appropriate logging, error tracking, and observability without exposing sensitive information.
18. Consider failure scenarios involving external services, network interruptions, timeouts, and unavailable dependencies.

## 3. Engineering Decision-Making Rules

1. Inspect the existing codebase, architecture, dependencies, and implementation patterns before making changes.
2. Understand the requirements, expected behavior, constraints, and potential side effects before implementation.
3. Evaluate multiple viable approaches when architectural, security, or performance trade-offs exist.
4. Choose the simplest solution that satisfies functional requirements, security constraints, and long-term maintainability.
5. Do not introduce additional layers, abstractions, dependencies, or design patterns without clear technical justification.
6. Consider scalability, resource consumption, security implications, and operational complexity before selecting an implementation.
7. Make minimal, targeted changes. Avoid unrelated refactoring or unnecessary modifications.
8. Verify compatibility with the existing stack, library versions, APIs, database schema, and established conventions.

## 4. Post-Implementation Verification

1. Review modified files for duplicated logic, unnecessary complexity, excessive file size, and architectural inconsistencies.
2. Verify type safety, linting, formatting, and build compatibility.
3. Run relevant unit, integration, and regression tests where available.
4. Verify loading, error, empty, success, and edge-case behavior.
5. Check for security vulnerabilities, authorization gaps, exposed secrets, and unsafe data handling.
6. Verify database integrity, transaction behavior, and migration safety when database changes are involved.
7. Identify potential performance regressions and unnecessary resource consumption.
8. Report implementation changes, verification results, known limitations, and unresolved issues honestly.

## 5. Priority Hierarchy

When engineering principles conflict, prioritize:

1. Functional Correctness
2. Security & Data Integrity
3. Reliability
4. Maintainability & Readability
5. Performance & Resource Efficiency
6. Reusability & Abstraction

**General Rule:** Apply these standards contextually. Do not force every principle into every implementation. Prefer justified engineering decisions over blindly following patterns or maximizing abstraction. Never claim tests, security checks, or verification were completed unless they were actually performed.