# Atomic Job Claiming
Workers claim one eligible job inside a database transaction. `FOR UPDATE SKIP LOCKED` prevents two workers from selecting the same row while allowing competing workers to continue scanning. The selected row is updated to CLAIMED with a worker ID and lock expiry before the transaction commits.
