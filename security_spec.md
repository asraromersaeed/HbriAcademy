# Security Specification

## Data Invariants
- A User profile can only be modified by its owner (except role modification) or an admin.
- Only an admin can write to courses, lessons, liveClasses, liveClassesPrivate, and payment/enrollment status (except users initiating).
- Students can read courses and liveClasses.
- Students can only read `liveClassesPrivate` if they have an active enrollment.

## Dirty Dozen Payloads
TBD during linting/testing phase.
