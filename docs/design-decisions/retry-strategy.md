# Retry Strategy
Retry policies support FIXED, LINEAR and EXPONENTIAL delay. Each failure is recorded as a JobRetry. Jobs enter RETRYING with a future scheduledAt value. After maxAttempts the job is moved to DEAD_LETTER and a DeadLetterEntry preserves the permanent failure reason.
