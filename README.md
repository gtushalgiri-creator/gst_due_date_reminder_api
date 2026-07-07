# GST Due Date Reminder API

A production-ready REST API built with **Node.js**, **Express.js**, **Prisma ORM**, and **PostgreSQL** to help businesses manage GST return due dates, receive email reminders, and securely manage user accounts.

---

## Features

### Authentication
- User Registration
- User Login
- JWT Authentication
- Refresh Token Rotation
- Forgot Password
- Reset Password
- Change Password
- Logout

### Profile Management
- View Profile
- Update Profile
- Upload Avatar
- Automatic deletion of old avatar

### GST Reminder Management
- Create Reminder
- View Reminder
- Update Reminder
- Delete Reminder
- Pagination
- Search
- Filter
- Sorting

### Dashboard
- Total Reminders
- Pending Reminders
- Completed Reminders
- Upcoming Reminders
- Dashboard Analytics

### Email Services
- GST Reminder Emails
- Password Reset Emails
- Resend Email Integration

### Background Jobs
- Daily Reminder Cron Job
- Refresh Token Cleanup Job

### Reporting
- Export Reminders to CSV

### Security
- JWT Authentication
- Refresh Token Rotation
- Password Hashing (bcrypt)
- Helmet
- Rate Limiting
- CORS
- Request Validation
- Centralized Error Handling
- Winston Logging
- Request ID Tracking

### Documentation
- Swagger API Documentation

---

## Tech Stack

### Backend
- Node.js
- Express.js

### Database
- PostgreSQL (Neon)
- Prisma ORM

### Authentication
- JWT
- bcrypt

### Email
- Resend

### Documentation
- Swagger

### Other Libraries
- Multer
- Joi
- node-cron
- Winston
- uuid
- csv-writer
- Helmet
- Morgan
- Compression

---

## Project Structure

```
gst_due_date_reminder_api/
│
├── prisma/
├── logs/
├── uploads/
├── src/
│   ├── config/
│   ├── constants/
│   ├── controller/
│   ├── cron/
│   ├── jobs/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── validators/
│   └── index.js
│
├── package.json
├── README.md
└── .env
```

---

## Installation

Clone the repository

```bash
git clone <repository-url>
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
PORT=5000
DATABASE_URL=your_database_url
JWT_SECRET=your_jwt_secret
RESEND_API_KEY=your_resend_api_key
NODE_ENV=development
```

Generate Prisma Client

```bash
npx prisma generate
```

Run migrations

```bash
npx prisma migrate deploy
```

Start the server

```bash
npm start
```

Development mode

```bash
npm run dev
```

---

## API Documentation

Swagger Documentation

```
http://localhost:5000/api-docs
```

---

## Main API Endpoints

### Authentication

```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/refresh
POST /api/auth/forgot-password
POST /api/auth/reset-password
PUT  /api/auth/change-password
POST /api/auth/logout
```

### Profile

```
GET    /api/profile
PUT    /api/profile
PATCH  /api/profile/avatar
```

### GST Reminders

```
POST   /api/reminders
GET    /api/reminders
GET    /api/reminders/:id
PUT    /api/reminders/:id
DELETE /api/reminders/:id
```

### Dashboard

```
GET /api/dashboard
GET /api/dashboard/analytics
GET /api/dashboard/upcoming
GET /api/dashboard/export/csv
```

---

## Security Features

- JWT Authentication
- Refresh Token Rotation
- Password Hashing
- Request Validation
- Rate Limiting
- Helmet Security
- CORS
- Request ID Tracking
- Winston Logging
- Centralized Error Handling

---

## Testing

The application has been manually tested using Postman.

Tested features include:

- Authentication
- Profile APIs
- Reminder CRUD
- Dashboard APIs
- CSV Export
- Email Sending
- File Upload
- Cron Jobs
- Error Handling

---

## Future Improvements

- Role-Based Access Control (Admin/User)
- Email Verification
- Docker Support
- Redis Caching
- Unit Testing (Jest)
- CI/CD Pipeline
- SMS Notifications
- Multi-language Support

---

## Author

**Tushalgiri Goswami**

Backend Developer | Information Technology Student

GitHub:
https://github.com/<Tushalgiri Goswami>

LinkedIn:
https://linkedin.com/in/<[your-profile](https://www.linkedin.com/in/tushalgiri-goswami-cte-gecbvn-it-701019369?utm_source=share_via&utm_content=profile&utm_medium=member_android)>

---

## License

This project is licensed under the MIT License.
