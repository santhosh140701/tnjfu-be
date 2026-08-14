# TNJFU Backend API

This is the production-ready Node.js, Express, TypeScript, and Prisma backend for TNJFU.

## Prerequisites

- Node.js 24 LTS
- PostgreSQL database
- npm

## Setup

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Environment configuration:
   - Copy \`.env.example\` to \`.env\`.
   - Update \`DATABASE_URL\` to point to your PostgreSQL database.
   - Adjust \`PORT\`, \`CORS_ORIGINS\`, and \`LOG_LEVEL\` as needed.

## Prisma Configuration

This project uses Prisma 7 with the PostgreSQL adapter.
The generated Prisma Client is output to \`src/generated/prisma\`.

To format, validate, and generate the Prisma Client:
\`\`\`bash
npm run prisma:format
npm run prisma:validate
npm run prisma:generate
\`\`\`

To run migrations:
\`\`\`bash
npm run prisma:migrate
\`\`\`

To seed the database:
\`\`\`bash
npm run db:seed
\`\`\`

To open Prisma Studio:
\`\`\`bash
npm run prisma:studio
\`\`\`

## Development

Start the development server with live reload:
\`\`\`bash
npm run dev
\`\`\`

## Build and Production

Typecheck the codebase:
\`\`\`bash
npm run typecheck
\`\`\`

Build for production:
\`\`\`bash
npm run build
\`\`\`

Start the production server:
\`\`\`bash
npm run start
\`\`\`

## Health Endpoint

A health check endpoint is available to verify the API and database connectivity:
\`\`\`
GET /api/v1/health
\`\`\`

## Folder Architecture

- \`prisma/\`: Database schema, migrations, and seed.
- \`src/config/\`: Environment and database configuration.
- \`src/constants/\`: Global application constants.
- \`src/controllers/\`: Request handling and response formatting.
- \`src/middlewares/\`: Express middlewares (error handling, validation, etc.).
- \`src/routes/\`: API route definitions.
- \`src/services/\`: Business logic and database operations.
- \`src/utils/\`: Helper functions and utilities.
- \`src/validations/\`: Zod validation schemas.
- \`src/generated/prisma/\`: Generated Prisma Client.
