# CASE STUDY – LearnFlow Online Course Payment Gateway

## 1. Project title

**LearnFlow – Online Course Store with PayPal Sandbox Payment Gateway**

## 2. Introduction

LearnFlow is a full-stack web application where a student can view available online courses, create an account, log in, select a course and complete a test payment through PayPal Sandbox. An administrator can review users' orders and payment records through an admin dashboard.

The project demonstrates how a frontend, backend, database and external payment service communicate with each other.

## 3. Problem statement

An online course provider needs a simple website where learners can browse courses and pay online. The system must record orders, prevent users from changing the course price in the browser, and show whether a payment was successful, cancelled or failed.

## 4. Objectives

1. Display courses in a clear user interface.
2. Provide Student registration and login.
3. Provide a separate Admin role and protected dashboard.
4. Store users, courses and orders in MongoDB.
5. Connect the application to PayPal Sandbox.
6. Verify payment details on the backend.
7. Maintain order history and payment status.
8. Demonstrate a complete full-stack application.

## 5. Technology used

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React + Vite | User interface |
| UI | React-Bootstrap + CSS | Responsive design |
| Routing | React Router | Page navigation |
| Backend | Node.js + Express | REST API |
| Database | MongoDB + Mongoose | Store application data |
| Authentication | JWT + bcryptjs | Login and password hashing |
| Validation | Zod | Validate API input |
| Payment | PayPal REST API + JS SDK | Sandbox checkout |
| Security | Helmet, CORS, rate limiting | Basic API protection |

## 6. Main modules

### A. Student module

- Register a new account.
- Log in and log out.
- Browse the available courses.
- Select a course and open checkout.
- View previous orders.
- Request a refund for an eligible paid order.

### B. Admin module

- Log in using an Admin account.
- View dashboard statistics.
- Review payments, refunds and failed payments.
- Review order information.
- Use available order-management and reporting actions.

### C. Course module

- Read active courses from MongoDB.
- Display course title, description, image and price.
- Use the backend course price as the official amount.

### D. Payment module

- Create an internal order.
- Ask the backend to create a PayPal Sandbox order.
- Display PayPal checkout to the buyer.
- Capture the approved order through the backend.
- Verify payment status, amount and currency.
- Save the final payment status in MongoDB.

## 7. System architecture

```text
Student / Admin
      |
      v
React + Vite Frontend
      |
      | REST API + JWT
      v
Node.js + Express Backend
      |
      +--------------------+
      |                    |
      v                    v
MongoDB Database      PayPal Sandbox REST API
      |                    |
      +---------<----------+
          Payment result
```

The frontend handles presentation. The backend handles authentication, business rules, order creation, payment capture and verification. MongoDB stores application records. PayPal Sandbox simulates the external payment service.

## 8. Database collections

### Users

- Name
- Email
- Password hash
- Role (`user` or `admin`)

### Courses

- Title
- Slug
- Description
- Price
- Currency
- Active status

### Orders

- Student/user reference
- Course reference and title snapshot
- PayPal order ID
- Capture ID
- Amount and currency
- Payment status
- Course access status
- Refund information
- Order event history

### Webhook Events

- PayPal event ID
- Event type
- Verification status
- Processing status
- Event payload

## 9. Payment process

1. Student logs in.
2. Student selects a course.
3. Frontend sends the course ID to the backend.
4. Backend reads the course price from MongoDB.
5. Backend creates an internal order and a PayPal Sandbox order.
6. PayPal checkout is displayed to the student.
7. Student approves the test payment using a Sandbox buyer account.
8. Frontend sends the PayPal order ID to the backend.
9. Backend captures the order through PayPal.
10. Backend verifies the capture status, amount and currency.
11. Backend updates the order in MongoDB.
12. Student can view the payment result and order history.

## 10. Payment status

| Status | Meaning |
|---|---|
| CREATED | Order created; payment not completed |
| PENDING | Buyer approval or processing is pending |
| SUCCESS | Payment capture verified successfully |
| FAILED | Payment failed or verification failed |
| CANCELLED | Buyer cancelled checkout |
| REFUNDED | Refund completed |

## 11. Security considerations

- Passwords are stored as hashes, not plain text.
- Protected routes require a valid JWT.
- Admin routes require the Admin role.
- Course price is read from the database on the server.
- PayPal Client Secret is kept in backend environment variables.
- Payment capture is performed and verified by the backend.
- API requests use validation and rate limiting.
- Webhook events are checked and tracked to reduce duplicate processing.

## 12. Testing plan

| Test case | Expected result |
|---|---|
| Open course page | Active courses are displayed |
| Register with valid details | Account is created |
| Login with correct details | User is logged in |
| Login with wrong password | Error message is shown |
| Open Admin page as Student | Access is denied |
| Open Admin page as Admin | Dashboard is displayed |
| Checkout without login | User is redirected to login |
| Start checkout with valid Sandbox setup | PayPal button is displayed |
| Approve Sandbox payment | Backend verifies and records success |
| Cancel Sandbox checkout | Order is marked cancelled |
| Open order history | User's orders are displayed |
| Open backend health URL | API health response is returned |

## 13. Limitations

- PayPal Sandbox credentials and internet access are required for payment testing.
- MongoDB must be available on the computer where the project runs.
- Sandbox payments are simulated and do not transfer real money.
- A webhook needs a reachable backend URL and a configured webhook ID for full external webhook testing.
- The project is intended for academic demonstration and requires further security review before production use.

## 14. Conclusion

LearnFlow demonstrates the integration of React, Node.js, Express, MongoDB and PayPal Sandbox in one full-stack application. It provides a course catalogue, user authentication, role-based Admin access, order management and a simulated online payment workflow. The project helps demonstrate how a secure payment process is divided between the frontend, backend, database and payment provider.
