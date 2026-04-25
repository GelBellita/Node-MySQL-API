# Node MySQL API

A RESTful API built with Node.js and MySQL that supports user account management with JWT authentication, email verification, and role-based access control.

---

## Technologies Used

- Node.js
- Express.js
- MySQL
- JSON Web Tokens (JWT)
- Nodemailer (Ethereal Email for testing)

---

## Features

- User Registration with Email Verification
- JWT Authentication & Refresh Tokens
- Role-based Access Control (Admin / User)
- Forgot Password & Reset Password via Email
- CRUD operations on Accounts (Create, Read, Update, Delete)

---

## Getting Started

### Prerequisites

- Node.js installed
- MySQL running locally
- A tool like Postman to test the API

1. Create a `config.json` file in the root directory with your database and email settings:
   ```json
   {
     "database": {
       "host": "localhost",
       "port": 3306,
       "user": "root",
       "password": "YOUR_PASSWORD",
       "database": "node_mysql_api"
     },
     "secret": "YOUR_SECRET_KEY",
     "emailFrom": "YOUR_EMAIL",
     "smtpOptions": {
       "host": "smtp.ethereal.email",
       "port": 587,
       "auth": {
         "user": "YOUR_EMAIL",
         "pass": "YOUR_PASSWORD"
       }
     }
   }
   ```

2. Start the server:
   ```bash
   npm run start:dev
   ```

The API will run at `http://localhost:4000`.

---

## Testing with Postman

1. **Register** – POST `/accounts/register` with user details in the body
2. **Verify Email** – Check Ethereal inbox for the token, POST to `/accounts/verify-email`
3. **Login** – POST `/accounts/authenticate`, copy the `jwtToken` from the response
4. **Authenticated requests** – Use the `jwtToken` as a Bearer Token in the Authorization tab
5. **Update/Delete** – PUT or DELETE `/accounts/:id` with Bearer Token

---

## Notes

- `config.json` is excluded from version control via `.gitignore` to protect credentials
- Ethereal Email is used for development/testing — no real emails are sent
- Admin users can manage all accounts; regular users can only manage their own