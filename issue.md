# Project Setup: ElysiaJS + Drizzle + MySQL with Bun

## Objective
Create a new backend web service project in the current directory using the specified technology stack. This document serves as a high-level implementation guide.

## Technology Stack
- **Runtime & Package Manager:** Bun
- **Web Framework:** ElysiaJS
- **ORM:** Drizzle ORM
- **Database:** MySQL

## High-Level Implementation Steps

### 1. Project Initialization
- Initialize a new Bun project in the current directory.
- Install the necessary core dependencies: `elysia`.
- Install Drizzle ORM and MySQL driver dependencies: `drizzle-orm`, `mysql2`.
- Install development dependencies for Drizzle Kit: `drizzle-kit`.

### 2. Database Configuration (Drizzle & MySQL)
- Set up the Drizzle configuration file (`drizzle.config.ts`) to connect to the MySQL database.
- Create a `schema.ts` file to define a basic initial schema (e.g., a simple `users` table).
- Create a `.env` file to manage the `DATABASE_URL` securely.
- Add scripts in `package.json` to handle Drizzle migrations (e.g., `drizzle-kit generate`, `drizzle-kit push`).

### 3. Application Setup (ElysiaJS)
- Create the main application entry point (e.g., `src/index.ts`).
- Initialize the ElysiaJS server.
- Set up the database connection using Drizzle and `mysql2`.
- Make the database instance available to the route handlers.

### 4. Create Basic Endpoints
- Implement a health check endpoint (`GET /`) to verify the server is running correctly.
- Implement at least one route that interacts with the database (e.g., `GET /users` or `POST /users`) to verify the database connection and schema are working as expected.

### 5. Execution & Verification
- Run \`docker-compose up -d\` to start the local MySQL database.
- Run \`bun run db:generate\` to generate the database migrations based on your schema.
- Run \`bun run db:push\` to apply the schema to the database.
- Set up a development script in \`package.json\` to run the application with Bun's watch mode (\`bun --watch run src/index.ts\`).
- Run \`bun run dev\` and verify that the server starts successfully and the endpoints return the expected responses.

## Notes for Implementer
- Ensure the project is properly typed using TypeScript (which is native to Bun).
- Keep the project structure clean and scalable, separating database logic, schemas, and route handlers.
- The instructions should be executable without requiring manual boilerplate setup where possible.
