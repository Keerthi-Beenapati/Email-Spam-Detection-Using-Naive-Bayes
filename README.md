# Email Spam Detection using Naive Bayes

A full-stack email spam classification application built with React, TypeScript, Express, Drizzle ORM, and PostgreSQL.

## Requirements

- Node.js 20 or later (LTS recommended)
- npm
- PostgreSQL 14 or later
- VS Code (recommended)

## Setup

1. Extract this folder and open `spam-detector` in VS Code.
2. Create a PostgreSQL database named `spam_detector` (or choose another name).
3. Copy `.env.example` to `.env`.
4. Edit `.env` and set `DATABASE_URL` and a secure `SESSION_SECRET`.

Example:

```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/spam_detector
SESSION_SECRET=replace-with-a-long-random-secret
```

5. Open the VS Code terminal in this project folder and install dependencies:

```bash
npm install
```

6. Confirm `.env` is in the same folder as `package.json`. Do not share it or upload it publicly.

7. Create/update the database tables:

```bash
npm run db:push
```

8. Start the development server:

```bash
npm run dev
```

9. Open `http://localhost:5000`. Register an account, then sign in. New accounts are saved in PostgreSQL; passwords are stored as scrypt hashes, not plain text.

## Production build

```bash
npm run check
npm run build
npm start
```

## Model notes

The server now uses a Multinomial Naive Bayes classifier with Laplace smoothing. A small labelled starter corpus is embedded in `server/routes.ts` so the application can run without downloading a dataset. This corpus is for demonstration and coursework only; it is not sufficient for production-grade spam filtering. For a serious evaluation, replace `TRAINING_MESSAGES` with a larger, representative, labelled email dataset and evaluate on a separate held-out test set.

The returned `probability` is a fraction from 0 to 1. The frontend converts it to a percentage for display. Analytics are scoped to the signed-in user. Accuracy is returned as `null` because prediction history does not contain ground-truth labels; reporting a fixed accuracy would be misleading.

## Troubleshooting

- `DATABASE_URL must be set`: ensure `.env` exists in the project root (beside `package.json`) and contains a valid connection string.
- `Registration failed` with a database error: start PostgreSQL, check the database name/password in `.env`, then run `npm run db:push` again.
- `Email already exists`: use the sign-in page for that email address. Email matching is case-insensitive.
- PostgreSQL connection refused: start the PostgreSQL service and verify host, port, username, password, and database name.
- Port already in use: stop the other process using the port, then restart the server.
- Dependency errors: use Node.js 20+ and run `npm install` again.
"# Email-Spam-Detection-Using-Naive-Bayes" 
"# Email-Spam-Detection-Using-Naive-Bayes" 
"# Email-Spam-Detection-Using-Naive-Bayes" 
"# Email-Spam-Detection-Using-Naive-Bayes" 
