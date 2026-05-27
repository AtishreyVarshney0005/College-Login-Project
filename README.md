# College Management System

Quick start:

1. Backend

- Copy `server/.env.example` to `server/.env` and fill values.
- Install dependencies and start server:

```bash
cd server
npm install
npm run dev   # or npm start
```

2. Database

- Import `database/college.sql` into a MySQL server.
- Ensure `.env` DB_* values match your MySQL instance.

3. Frontend

```bash
cd client
npm install
npm start
```

4. Notes

- The frontend expects the backend at `http://localhost:5000` by default.
- Authentication uses JWT; token is stored in `localStorage`.
- If you run into CORS or auth issues, confirm `JWT_SECRET` matches in `.env`.

