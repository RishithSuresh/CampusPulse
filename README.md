# CampusPulse CGPA Calculator

Simple full-stack Next.js app for calculating a student's CGPA.

## What it does

- Accepts course name, credits, and grade values from a responsive UI
- Sends the data to a server-side API route for calculation
- Returns the final CGPA plus a per-course breakdown

## Run it

```bash
npm install
npm run dev
```

Open the app in your browser at `http://localhost:3000`.

## Calculation model

The API uses a weighted average:

```text
CGPA = sum(credit × grade points) / sum(credit)
```

Grade points currently range from `A+ = 10` down to `F = 0`.