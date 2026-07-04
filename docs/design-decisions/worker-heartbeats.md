# Worker Heartbeats
Every worker updates lastHeartbeat and stores telemetry periodically. The recovery manager treats a worker as stale after 15 seconds, marks it UNRESPONSIVE and returns CLAIMED/RUNNING jobs to QUEUED. Job handlers should use idempotency keys for external side effects because distributed recovery is at-least-once.
