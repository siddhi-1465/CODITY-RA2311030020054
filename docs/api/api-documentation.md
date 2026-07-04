# API
Base URL: `/api`
Authentication uses `Authorization: Bearer <JWT>`.
- `POST /auth/register`, `POST /auth/login`
- `GET|POST /projects`
- `GET|POST /queues`, `POST /queues/:id/pause`, `POST /queues/:id/resume`
- `GET|POST /jobs`, `POST /jobs/batch`, `GET /jobs/:id`, `POST /jobs/:id/retry`, `POST /jobs/:id/replay`
- `GET /workers`, `GET /workers/:id`
- `GET /metrics`, `GET /metrics/throughput`
- `GET|POST /chaos`
- `GET /ai/failures`
