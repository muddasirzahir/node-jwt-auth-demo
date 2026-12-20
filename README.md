# JWT Auth Demo

Minimal **Node.js + Express** authentication demo using **JWT** and **bcrypt**.

## Endpoints

- `POST /api/register` — create user (password hashed with bcrypt)
- `POST /api/login` — returns a signed JWT (1h expiry)
- `GET /api/profile` — protected route, requires `Authorization: Bearer <token>`

## Run

```bash
npm install
cp .env.example .env
npm run dev
```
