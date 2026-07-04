# Testing Strategy
Unit tests cover password hashing, retry calculations, health score boundaries and worker semaphore limits. Critical integration tests should run against disposable PostgreSQL and start competing workers to prove no job receives two simultaneous successful claims. Chaos demonstrations validate stale-worker recovery and DLQ transitions.
