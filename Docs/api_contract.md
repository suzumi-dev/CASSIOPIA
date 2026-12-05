# What the frontend expects from the backend

Base address: `BLOOM_API` in `js/config.js` (default `http://localhost:8000`). The backend must allow requests from the page (CORS).
If a call fails, the frontend keeps working with built-in answers and a demo cloud. Adjust the names below to match the real backend.

## AI guide
`POST /chat`
Request: `{ "message": "text", "language": "en | am | om | ti", "history": [{ "role": "user | assistant", "content": "text" }] }`
Response: `{ "reply": "text" }`  (the page also accepts `response`, `answer` or `message`)

## Encrypted vault backup (the server never sees readable data)
`PUT /vault/{id}`  body: `{ "items": [...], "ts": 1700000000000 }`  stores it under `id`.
`GET /vault/{id}`  returns the same JSON, or 404.
`id` is a 40-character fingerprint of her recovery code. Never log or inspect `items`.
