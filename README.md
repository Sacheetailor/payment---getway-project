# LearnFlow – Full-Stack Payment Gateway Project

A student demonstration project for an online course store. It uses React + Vite for the frontend, Node.js + Express for the backend, MongoDB for data, JWT authentication, and PayPal **Sandbox** for simulated checkout.

> **Important:** This is a local classroom/demo project. It is not production-certified. Do not switch it to live payments for a college demonstration.

## Table of contents

- [Project overview](#1-technology)
- [Requirements](#2-requirements-on-your-laptop)
- [Folder structure](#3-folder-structure)
- [Installation and setup](#4-first-time-setup-windows--vs-code)
- [Demo login details](#5-demo-login-details)
- [PayPal Sandbox setup and payment flow](#6-paypal-sandbox-payment--separate-accounts)
- [Features](#7-main-features)
- [Commands](#8-useful-commands)
- [Troubleshooting](#9-troubleshooting)
- [Teacher's laptop setup](#10-moving-the-project-to-the-teachers-laptop)
- [Screenshots gallery](#12-application-screenshots)
- [Page and module guide](#13-page-and-module-guide)
- [Project links and references](#14-official-documentation-links)
- [Presentation checklist](#15-final-demonstration-checklist)


## 1. Technology

- Frontend: React 18, Vite, React Router, React-Bootstrap
- Backend: Node.js, Express
- Database: MongoDB + Mongoose
- Authentication: JWT + bcrypt password hashing
- Payment: PayPal REST API + PayPal JavaScript SDK (Sandbox)
- Validation/security: Zod, Helmet, CORS, express-rate-limit

## 2. Requirements on your laptop

Install these before running the project:

1. Node.js 18 or newer (LTS recommended) and npm.
2. MongoDB Community Server running locally, **or** a MongoDB Atlas database URI.
3. Internet connection for npm packages and PayPal Sandbox.
4. PayPal Sandbox app credentials if you want to test the payment button.

Check Node/npm:

```powershell
node -v
npm -v
```

## 3. Folder structure

After extracting the ZIP, open the folder containing this `README.md` and `package.json` directly in VS Code.

```text
LearnFlow-Submission/
├── package.json
├── README.md
├── CASE_STUDY.md
├── START_HERE.txt
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── scripts/
│   │   └── seed.js
│   └── src/
│       ├── app.js
│       ├── server.js
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── services/
│       └── utils/
└── frontend/
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── api/
        ├── components/
        ├── context/
        ├── pages/
        └── styles.css
```

## 4. First-time setup (Windows / VS Code)

### Step A – Extract and open

1. Extract `LearnFlow-Submission.zip`.
2. Open VS Code.
3. Select **File → Open Folder**.
4. Select the extracted `LearnFlow-Submission` folder.
5. Open **Terminal → New Terminal**.
6. Confirm the terminal path ends with `LearnFlow-Submission` and that `dir` shows `package.json`, `backend`, and `frontend`.

### Step B – Install packages

Run this from the project root (the folder containing the root `package.json`):

```powershell
npm run install:all
```

Wait until all three npm install steps finish. Do not close the terminal during installation.

### Step C – Create the backend .env file

Run:

```powershell
Copy-Item backend/.env.example backend/.env
```

Open `backend/.env`. It is a private local configuration file and is intentionally not included in the ZIP.

Set these values:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/learnflow_payment_gateway
JWT_SECRET=put_a_long_random_private_value_here
PAYPAL_MODE=sandbox
PAYPAL_CLIENT_ID=YOUR_PAYPAL_SANDBOX_CLIENT_ID
PAYPAL_CLIENT_SECRET=YOUR_PAYPAL_SANDBOX_CLIENT_SECRET
```

- If using local MongoDB, make sure the MongoDB service is running.
- If using Atlas, replace `MONGODB_URI` with your own Atlas connection string and allow your laptop's IP in Atlas Network Access.
- Replace the JWT value with a long random string. It is not an email or Gmail password.
- PayPal Client ID and Secret are obtained from a PayPal Developer **Sandbox** REST app. Keep the Client Secret private.
- Leave `PAYPAL_MODE=sandbox`. Do not use live credentials or real payment details.

### Step D – Create demo users and sample courses

From the project root:

```powershell
npm run seed
```

This creates/updates the sample Student and Admin users and inserts sample courses. Running seed again resets the demo users to the documented demo passwords.

### Step E – Start the project

From the project root:

```powershell
npm run dev
```

Open the frontend:

- Website: http://localhost:5173
- Backend health check: http://localhost:5000/api/health

To stop both servers, press `Ctrl + C` in the terminal.

## Course-specific checkout behaviour

All courses use the same checkout page layout by design. The course content is loaded dynamically from the selected course ID. The title, description, price and currency on the left/order summary must match the selected course. The current sample catalogue is:

| Course | Demo price |
|---|---:|
| Full-Stack Web Development Bootcamp | $49.99 USD |
| PayPal Payment Gateway Masterclass | $29.99 USD |
| MongoDB for Developers | $19.99 USD |

If an older course record remains in MongoDB, run `npm run seed` again. The updated seed script synchronizes the sample course title, description, price, currency and image URL. The same checkout design appearing for every course is expected; the course-specific details should change.

If the selected course title or price does not change, verify that the browser URL ends with that course's ID and run the seed command from the project root.

### Why the PayPal setup warning appears

The warning `PAYPAL_NOT_CONFIGURED` means the project has no valid PayPal Sandbox app credentials. This is not fixed by changing the course or by using the Student/Admin login. Payment cannot be completed until a PayPal Sandbox REST app Client ID and Client Secret are entered in the private `backend/.env` file. The application now avoids calling the payment-create API until the public Client ID is available and shows a clear setup warning instead.

## 5. Demo login details

These are **local application login credentials**, not Gmail credentials and not PayPal credentials.

| Role | Email | Password |
|---|---|---|
| Student | `student@example.com` | `password123` |
| Admin | `admin@example.com` | `admin123` |

The seed script sets these demo passwords. For a fresh local database, run `npm run seed`.

**For submission:** change or remove demo passwords before any public deployment. They are only for a local classroom demonstration.

## 6. PayPal Sandbox payment – separate accounts

There are three different credential types. Do not mix them:

1. **LearnFlow Student/Admin login:** the demo details in section 5.
2. **PayPal Sandbox Business app credentials:** Client ID and Client Secret go in `backend/.env`. These allow the backend to communicate with PayPal.
3. **PayPal Sandbox Personal buyer account:** this is the test buyer identity used on the PayPal checkout page. It is not the Student login and is not a real Gmail login.

A PayPal Sandbox buyer account and app credentials must be created/managed by the account owner or teacher in the PayPal Developer Dashboard. Use only the official Sandbox test accounts provided there. Never send the Client Secret or account password to anyone.

If PayPal is not configured, the website, course listing, Student login and Admin dashboard can still be demonstrated, but PayPal checkout will not complete.

### Payment test flow

1. Start MongoDB.
2. Start LearnFlow with `npm run dev`.
3. Log in as the Student demo user.
4. Select a course and choose Enroll.
5. PayPal Sandbox checkout button appears only after a valid Sandbox Client ID is configured.
6. Approve the test transaction using the Sandbox Personal buyer account.
7. The backend captures/verifies the payment and updates the order.
8. View the result in Order History and the Admin dashboard.

## 7. Main features

- Course catalogue and course details
- Student registration and login
- Admin role-based login and dashboard
- JWT-protected routes
- Server-side order creation and price lookup
- PayPal Sandbox order creation and capture
- Server-side payment amount/status verification
- Payment success, failure and cancellation states
- Order history and order confirmation
- Refund request tracking and admin refund actions
- Admin payment/order summaries and CSV reports
- Webhook endpoint for PayPal event processing

## 8. Useful commands

| Command | Purpose |
|---|---|
| `npm run install:all` | Install root, backend and frontend packages |
| `npm run seed` | Create/reset demo accounts and sample courses |
| `npm run dev` | Run frontend and backend together |
| `npm run build` | Build the frontend for production |
| `npm run check:backend` | Basic Node syntax check of backend entry file |

## 9. Troubleshooting

### `Missing script: "install:all"`

You are in the wrong folder. In VS Code Explorer, open the folder that directly contains the root `package.json`. Run `dir` and confirm that `backend` and `frontend` are visible next to it.

### `Could not connect to MongoDB`

Start the MongoDB service, or correct `MONGODB_URI` in `backend/.env`. For Atlas, check the connection string, database user, and Network Access allowlist.

### `PAYPAL_NOT_CONFIGURED` / Client ID not configured

Add a valid PayPal Sandbox Client ID and Client Secret in `backend/.env`, save the file, and restart the backend. Do not paste secrets into source code or frontend files.

### PayPal button does not appear

Check that:
- `PAYPAL_MODE=sandbox`
- `PAYPAL_CLIENT_ID` is a real Sandbox app Client ID, not the `YOUR_...` placeholder
- Backend is running on port 5000
- `http://localhost:5000/api/config` returns a non-empty `paypalClientId`
- Browser console has no SDK/network error

### Student/Admin login fails

Make sure MongoDB is running and run `npm run seed` from the project root. Use the exact demo email and password in section 5.

### Port already in use

Close the other app using port 5000 or 5173, then restart this project.

## 10. Moving the project to the teacher's laptop

The ZIP contains the source code, package manifests, `.env.example`, README and case study. On the teacher's laptop:

1. Install Node.js and MongoDB (or arrange an Atlas database).
2. Extract the ZIP and open the project root.
3. Run `npm run install:all`.
4. Create `backend/.env` from `.env.example` and enter that laptop's database URI and the teacher-approved PayPal Sandbox app credentials.
5. Run `npm run seed`.
6. Run `npm run dev`.

**The source code can be transferred, but machine-specific services and private credentials cannot be bundled.** The teacher's laptop must have Node/npm and database access configured. PayPal transactions also require valid Sandbox credentials and internet access. Therefore no honest developer can guarantee payment testing on a different laptop without those setup steps.

## 11. Security notes

- Never upload `backend/.env`.
- Never share PayPal Client Secret, database password, JWT secret or PayPal buyer password.
- Use Sandbox only for the demonstration.
- Demo credentials are intentionally simple and must not be used on a public server.
- This project is an educational demonstration, not a production payment platform. A production deployment needs additional review, HTTPS, secrets management, monitoring, and security testing.

---

## 12. Application screenshots

The following PNG screenshots are included in the project root. They can be viewed directly on GitHub and in VS Code. The image paths are relative, so they continue to work when the complete project folder is uploaded to GitHub.

> **Screenshot note:** These are the project's supplied UI/demo screenshots for documenting the intended screens and payment states. A screenshot of a success screen is not proof that a live transaction has been executed on the computer being used. Actual PayPal Sandbox payment must be tested after valid Sandbox credentials and database configuration are added.

### 12.1 Course listing / home page

![LearnFlow course listing](./01_course_listing.png)

**What it shows:** The course catalogue, course descriptions, prices, Buy Now actions and Sandbox label. A visitor can browse the available courses here.

### 12.2 Checkout and PayPal buttons

![LearnFlow PayPal checkout](./02_checkout_paypal.png)

**What it shows:** Selected course details, order summary, total amount and PayPal checkout options. The PayPal buttons require a valid Sandbox Client ID and internet access.

### 12.3 Payment success state

![LearnFlow payment success](./03_payment_success.png)

**What it shows:** The success-result interface displayed after the backend has verified a successful payment capture. Use Sandbox credentials to verify this flow during testing.

### 12.4 Payment failure state

![LearnFlow payment failure](./04_payment_failure.png)

**What it shows:** The failure-result interface for a payment that did not complete or could not be verified.

### 12.5 Payment cancelled state

![LearnFlow payment cancelled](./05_payment_cancelled.png)

**What it shows:** The cancellation screen shown when the buyer exits or cancels the checkout flow.

### 12.6 Order confirmation

![LearnFlow order confirmation](./06_order_confirmation.png)

**What it shows:** Order confirmation details after the payment workflow completes.

### 12.7 Order history and refund request

![LearnFlow order history and refund](./07_order_history_refund.png)

**What it shows:** A student's previous orders, payment statuses and the available refund-request action. Refund requests are subject to the backend's order and payment rules.

### 12.8 Admin dashboard

![LearnFlow admin dashboard](./08_admin_dashboard.png)

**What it shows:** Admin-side overview and payment/order management information. Access requires an account with the Admin role.

### 12.9 Login page

![LearnFlow login page](./09_login.png)

**What it shows:** The application login form. Use the demo Student or Admin credentials from section 5 after running the seed command.

## 13. Page and module guide

| Screen / module | Main purpose | Typical user | Main source file |
|---|---|---|---|
| Course catalogue | View active courses and prices | Visitor / Student | `frontend/src/pages/CourseListPage.jsx` |
| Register | Create a student account | Visitor | `frontend/src/pages/RegisterPage.jsx` |
| Login | Sign in to the application | Student / Admin | `frontend/src/pages/LoginPage.jsx` |
| Checkout | Start PayPal Sandbox checkout | Student | `frontend/src/pages/CheckoutPage.jsx` |
| Payment result | Show success, failure or cancellation | Student | `frontend/src/pages/PaymentResultPage.jsx` |
| Order confirmation | Display completed order details | Student | `frontend/src/pages/OrderConfirmationPage.jsx` |
| Order history | Review orders and refund requests | Student | `frontend/src/pages/OrderHistoryPage.jsx` |
| Admin dashboard | Review orders, payments, refunds and reports | Admin | `frontend/src/pages/AdminDashboardPage.jsx` |
| API setup | Express application and middleware | Backend | `backend/src/app.js` |
| Server startup | Connect database and start API server | Backend | `backend/src/server.js` |
| PayPal integration | Create/capture/refund PayPal transactions | Backend | `backend/src/services/paypalService.js` |
| Payment controller | Validate and process payment actions | Backend | `backend/src/controllers/paymentController.js` |
| Database models | Define User, Course, Order and WebhookEvent data | Backend | `backend/src/models/` |

## 14. Official documentation links

These links are included for setup and further study. Use the official documentation rather than copying private credentials from another person.

- [Node.js downloads](https://nodejs.org/en/download) – install Node.js and npm.
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) – install local MongoDB.
- [MongoDB Atlas](https://www.mongodb.com/products/platform/atlas-database) – hosted database option.
- [MongoDB connection guide](https://www.mongodb.com/docs/drivers/node/current/connect/) – database connection help.
- [React documentation](https://react.dev/learn) – frontend concepts.
- [Vite documentation](https://vite.dev/guide/) – frontend development server and build.
- [Express documentation](https://expressjs.com/) – backend framework.
- [PayPal Developer Dashboard](https://developer.paypal.com/dashboard/) – create/manage Sandbox accounts and REST apps.
- [PayPal Sandbox testing](https://developer.paypal.com/tools/sandbox/) – test buyer/seller accounts and transactions.
- [PayPal Orders API](https://developer.paypal.com/docs/api/orders/v2/) – order creation and capture reference.

### Important credential clarification

- **Gmail:** No personal Gmail account or Gmail password is required by LearnFlow. The demo emails (`student@example.com` and `admin@example.com`) are local application usernames only.
- **Student/Admin password:** These are the local demo passwords in section 5.
- **PayPal app Client ID/Secret:** These are generated for a Sandbox REST app and belong in `backend/.env`. Never put the Client Secret in React code, GitHub, screenshots or README.
- **PayPal Sandbox buyer account:** This is a separate test account managed in the PayPal Developer Dashboard. Use its test login only at the PayPal-hosted Sandbox checkout. Do not use the Student login there.
- **MongoDB URI:** This is the database connection string. If it contains a password, keep it private in `backend/.env`.

## 15. Final demonstration checklist

Before showing the project to the teacher, check each item on the same laptop that will run the demo:

- [ ] Node.js and npm are installed (`node -v`, `npm -v`).
- [ ] MongoDB service or Atlas database is reachable.
- [ ] `backend/.env` exists and contains valid local configuration.
- [ ] PayPal mode is set to `sandbox`.
- [ ] PayPal Sandbox Client ID and Client Secret are valid and private.
- [ ] `npm run install:all` completes without errors.
- [ ] `npm run seed` completes successfully.
- [ ] `npm run dev` starts both frontend and backend.
- [ ] Course listing opens at `http://localhost:5173`.
- [ ] Student demo login works.
- [ ] Admin demo login works.
- [ ] PayPal Sandbox checkout is tested with a Sandbox buyer account.
- [ ] Success, cancel and failure states are checked.
- [ ] No `.env` file, password, Client Secret or database credential is included in the submission ZIP or public repository.

**Submission reminder:** Keep `README.md`, `CASE_STUDY.md`, `CASE_STUDY_MAPPING.md`, all nine PNG screenshots, `frontend/` and `backend/` together in the same project root. Relative screenshot links in this README depend on the PNG files remaining beside this README.
