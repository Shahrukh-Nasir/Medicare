## To start the project:

To install the project in your machine please follow these are steps:

First, run the development server:

```bash
# Frist, Clone the project
git clone https://github.com/rahat2020/Medicare.git
# Second, install the packages
npm install
#or
yarn install
# Third, to run the development server
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.


## Backend (Prisma + PostgreSQL + NextAuth)

1. Copy `.env.example` to `.env` and adjust values.
2. Start Postgres locally (or use a hosted option) and set `DATABASE_URL`.
3. Install deps and generate client:
   ```bash
   npm install
   npm run prisma:generate
   npm run prisma:migrate
   npm run db:seed
   npm run dev
   ```
4. Demo users: `patient@demo.test` / `Passw0rd!` and `doctor@demo.test` / `Passw0rd!`.
5. APIs:
   - `GET /api/doctors?q=Cardiology&city=Berlin`
   - `GET /api/doctors/:id/availability`
   - `POST /api/appointments` with `{ doctorId, startTime, endTime }` (requires login).

