# Concurrency Model
Each worker owns a local ConcurrencyManager semaphore. Polling pauses when all execution slots are occupied. Queue-level concurrency is modeled in configuration; this MVP enforces worker concurrency and atomic claiming, while a production deployment would additionally use a queue-scoped advisory lock or Redis counter for strict global queue concurrency.
