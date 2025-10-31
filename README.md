# Medicare – Conflict-Free Medical Appointment Scheduling System

Medicare is a web-based scheduling platform that enables patients to search doctors, view real-time availability, and book medical appointments securely. The system ensures that no overlapping bookings occur for the same doctor, even under concurrent requests. Doctors can manage their availability with authenticated access, while patient interactions remain intuitive and protected.

---

## 🚀 Key Features

- Search doctors by name, specialization, or location  
- View detailed doctor information and availability  
- Request appointments with validation and conflict checks  
- Role-based access control (patients vs. doctors)  
- Secure authentication with session-based login  
- Fully responsive UI for desktop and mobile  
- Backend logic ensures temporal correctness using transactions  
- Database constraints prevent duplicate or overlapping entries  

---

## 🏛️ System Architecture

The platform is built using a modern and scalable full-stack architecture:

| Layer | Technology |
|------|------------|
| Frontend | Next.js (App Router), React, Tailwind CSS |
| Backend | Next.js API Routes |
| Authentication | NextAuth |
| Database | PostgreSQL |
| ORM | Prisma ORM |
| Deployment | Vercel (recommended) |

UML documentation (Use Case, Component, Sequence diagrams) is included in the project docs to demonstrate architectural structure and system interaction flows.

---

## ⚙️ Installation Guide

### ✅ Requirements
- Node.js 18 or newer
- PostgreSQL database instance
- npm or yarn installed locally

### 📥 Step-by-Step Setup

Clone the repository:
```bash
git clone https://github.com/<your-github-username>/medicare.git
cd medicare
```
Install dependencies:
```bash
npm install
```
Configure environment variables by creating .env:
```bash
DATABASE_URL="postgresql://user:password@localhost:5432/medicare"
NEXTAUTH_SECRET="your_secret_key"
NEXTAUTH_URL="http://localhost:3000"
```
Apply database schema:
```bash
npx prisma migrate dev
```
Run the development server:
```bash
npm run dev
```
The app will be available at:
👉 http://localhost:3000

🧪 Testing & Evaluation

The platform has been tested for:

Conflict detection during concurrent booking attempts

Authentication and authorization rule enforcement

Validation for appointment interval correctness

Reliable UI interaction flow

Example API test script (for conflict prevention):
```bash
curl -X POST http://localhost:3000/api/appointments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"doctorId":"D1","start":"2025-01-15T10:00:00Z","end":"2025-01-15T10:30:00Z"}'
  ```
Expected response: 200 OK if no conflict, or 409 Conflict if slot already taken.
📌 Roadmap

Planned improvements for future releases:

Email or SMS appointment notifications

Doctor acceptance or rejection workflow

Calendar export (ICS, Google Calendar integration)

Extended accessibility (WCAG standards)

Load testing and performance monitoring

👨‍💻 Author

Developed by: Muhammad Shahrukh Nasir

Location: Germany


