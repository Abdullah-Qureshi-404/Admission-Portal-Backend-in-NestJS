# Admission Portal Backend

NestJS backend for an admission workflow with user/admin authentication, degree management, user applications, merit-based approval, image uploads, Swagger docs, migrations, seeders, and testing.

## 1. Tech Stack and Libraries

### Core Framework
- NestJS 11
- TypeScript
- Node.js

### Database and ORM
- PostgreSQL
- TypeORM
- TypeORM migrations

### Auth and Security
- JWT (`@nestjs/jwt`, `passport-jwt`)
- Custom `AuthGuard`
- Role-based authorization (`RolesGuard`, `@Roles` decorator)
- Password hashing (`bcrypt`)

### API and Validation
- Swagger/OpenAPI (`@nestjs/swagger`)
- DTO validation (`class-validator`, `class-transformer`)

### File and Media
- Multer (memory storage)
- Backblaze B2 SDK (`backblaze-b2`) for image upload

### Messaging/Email
- Nodemailer for OTP email flow

### Scheduling
- `@nestjs/schedule` initialized at app level

### Testing and Quality
- Jest
- Supertest (e2e)
- ESLint
- Prettier

## 2. Project Features

- User and Admin registration/login
- JWT token based authorization
- Role-specific route protection
- Forgot password via OTP email
- Reset password for logged-in users
- Degree CRUD management
- User application create/read/update/delete
- Merit calculation and approval/rejection by admin
- Multi-image upload for applications
- Swagger API documentation
- Migration-based database schema management
- Seeder for degree data
- e2e test setup

## 3. Module Breakdown

### Auth Module
Responsibilities:
- Register user/admin
- Sign in and return JWT
- Reset password (authorized user)
- Forgot password (generate OTP + email)
- Verify OTP and update password

Main components:
- `auth.controller.ts`
- `auth.service.ts`
- `auth.guard.ts`
- `roles/roles.guard.ts`
- `roles/roles.decorator.ts`
- `roles/roles.enum.ts`

### Degree Module
Responsibilities:
- Add degree (Admin)
- List degrees
- Find degree by ID
- Update degree (Admin)
- Delete degree (Admin)

### User Application Module
Responsibilities:
- Create user application with image upload
- View own application
- Update own application
- Delete own application

### Admin Module
Responsibilities:
- View all submitted applications
- Update application status based on merit logic

Merit logic:
- `meritScore = metric * 0.5 + FSC * 0.5`
- Compare `meritScore` against `degree.merit_criteria`
- Set status to `approved` or `rejected`

## 4. API Documentation (Swagger)

Swagger is enabled in app bootstrap.

After backend start:
- `http://localhost:3000/api`

## 5. Full API Endpoints

Base URL:
- `http://localhost:3000`

### Auth APIs

1. `POST /auth/signup`
- Access: Public
- Body:
```json
{
  "username": "string",
  "email": "string",
  "password": "string",
  "role": "admin | user"
}
```

2. `POST /auth/signin`
- Access: Public
- Body:
```json
{
  "email": "string",
  "password": "string"
}
```

3. `POST /auth/resetPassword`
- Access: Authenticated
- Header: `Authorization: Bearer <token>`
- Body:
```json
{
  "oldPassword": "string",
  "newPassword": "string",
  "confirmPassword": "string"
}
```

4. `POST /auth/forgetPassword`
- Access: Public
- Body:
```json
{
  "email": "string"
}
```

5. `POST /auth/verifyOTP?token=<jwt_token>`
- Access: Public
- Body:
```json
{
  "otp": "string",
  "newPassword": "string",
  "confirmPassword": "string"
}
```

### Degree APIs

All degree routes use `AuthGuard` + `RolesGuard`.

1. `POST /degree`
- Access: Admin
- Header: `Authorization: Bearer <token>`
- Body:
```json
{
  "id": "string",
  "name": "string",
  "merit_criteria": 80
}
```

2. `GET /degree`
- Access: Authenticated (per current guard setup)

3. `GET /degree/:id`
- Access: Authenticated

4. `PATCH /degree/:id`
- Access: Admin

5. `DELETE /degree/:id`
- Access: Admin

### User Application APIs

All routes use `AuthGuard` + `RolesGuard`; business access is for `USER` role.

1. `POST /user-application`
- Access: User
- Header: `Authorization: Bearer <token>`
- Content-Type: `multipart/form-data`
- Fields:
  - `degreeID` (string)
  - `metric` (number)
  - `FSC` (number)
  - `images` (file array, max 10)

2. `GET /user-application`
- Access: User
- Returns current user's application

3. `PATCH /user-application`
- Access: User
- Content-Type: `multipart/form-data`
- Supports updating fields and images

4. `DELETE /user-application`
- Access: User

### Admin APIs

1. `GET /admin`
- Access: Admin
- Returns all applications (latest first)

2. `PATCH /admin/:id`
- Access: Admin
- Updates application status according to merit calculation

## 6. Data Model (Entities)

### Auth Entity
- `id` (uuid)
- `username` (string)
- `email` (string)
- `password` (hashed string)
- `role` (enum: admin/user)

### Degree Entity
- `id` (uuid)
- `name` (string)
- `merit_criteria` (decimal)
- relation: one degree to many applications

### UserApplication Entity
- `id` (uuid)
- `status` (`pending | approved | rejected`)
- `submittedAt` (timestamp)
- `createdAt`, `updatedAt`
- `metric` (float)
- `FSC` (float)
- `meritScore` (number)
- `imageFile` (text array of URLs)
- `userId`, `degreeId`
- relation to `Auth` and `Degree`

## 7. Validation and DTOs

DTOs in project:
- Auth DTOs:
  - `create-auth.dto.ts`
  - `passwod.dto.ts`
  - `forgetPassword.dto.ts`
  - `verifyOTP.dto.ts`
- Degree DTO:
  - `create-degree.dto.ts`
- User Application DTOs:
  - `create-user-application.dto.ts`
  - `update-user-application.dto.ts`

Validation used:
- `IsString`, `IsEmail`, `IsStrongPassword`, `IsEnum`, `IsNumber`, `IsOptional`, `IsNotEmpty`

## 8. Scripts

### Start and Build
```bash
npm run build
npm run start
npm run start:dev
npm run start:debug
npm run start:prod
```

### Migration and Schema
```bash
npm run migration:create
npm run migration:generate
npm run migration:show
npm run migration:run
npm run migration:revert
npm run schema:sync
npm run schema:drop
npm run typeorm:cache
```

### Seed
```bash
npm run seed
```

### Test
```bash
npm run test
npm run test:watch
npm run test:cov
npm run test:e2e
```

### Lint and Format
```bash
npm run lint
npm run format
```

## 9. Migrations and Seeders

### Migrations
Migration files exist in `src/shared/migrations` (multiple versions already included).

### Seeders
- Entry point: `seeds/main.seeder.ts`
- Degree seed: `seeds/degree.seed.ts`

Seed populates predefined degrees if not already present.

## 10. Testing

Configured testing includes e2e with Supertest.

Current e2e file:
- `test/app.e2e-spec.ts`

## 11. Environment Variables

Create `.env` in project root with keys:

```env
PORT=
SECRET_KEY=
EXPIRES_IN=
EMAIL_USER=
EMAIL_PASS=
```

Recommended (for cleaner configuration):

```env
DB_HOST=
DB_PORT=
DB_USERNAME=
DB_PASSWORD=
DB_NAME=
B2_KEY_ID=
B2_APP_KEY=
B2_BUCKET_ID=
B2_BUCKET_NAME=
```

Important:
- Do not commit actual secrets.
- Do not put passwords or API keys in README.

## 12. Local Run Guide

1. Install dependencies
```bash
npm install
```

2. Ensure PostgreSQL is running and database exists.

3. Add `.env` values.

4. Run migrations
```bash
npm run migration:run
```

5. Optional seed
```bash
npm run seed
```

6. Start backend
```bash
npm run start:dev
```

7. Open Swagger
```text
http://localhost:3000/api
```

## 13. Common Issues and Troubleshooting

### Database authentication failed
If you see postgres auth error:
- Verify DB username/password in backend DB config
- Ensure DB exists and postgres service is running

### Migration issues
- Build once if needed: `npm run build`
- Then run: `npm run migration:run`

### Email OTP not sending
- Check `EMAIL_USER` and `EMAIL_PASS`
- Verify email provider access rules (app password / SMTP settings)

### File upload issues
- Ensure request is `multipart/form-data`
- Use field name `images`
- Max files currently set to 10

## 14. Frontend Note

This repository also has an optional frontend app in `frontend/` (Vite + React), which runs separately from backend.

```bash
cd frontend
npm install
npm run dev
```
