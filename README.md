# Nexus

Nexus is a full-stack learning management system built with Next.js App Router, MongoDB, JWT auth, Cloudinary uploads, Razorpay payments, progress tracking, and quizzes.

## What This Project Does

- Public landing page with featured courses and marketing carousel.
- Email/password registration and login with HTTP-only cookie sessions.
- Student dashboard for purchased courses and progress tracking.
- Public course pages with server-side access gating for paid content.
- Razorpay checkout flow for purchasing courses.
- Admin workspace for creating, editing, and managing courses.
- Media upload flow for thumbnails and course videos through Cloudinary.
- Quiz creation, quiz attempts, and attempt history.

## Tech Stack

- Next.js 16 App Router
- React 19
- MongoDB + Mongoose
- JWT with HTTP-only cookies
- Cloudinary for image and video storage
- Razorpay for payments
- Tailwind CSS 4
- Framer Motion for animations

## Project Structure

```text
.
|-- AGENTS.md
|-- CLAUDE.md
|-- eslint.config.mjs
|-- jsconfig.json
|-- middleware.js
|-- next.config.mjs
|-- package.json
|-- postcss.config.mjs
|-- README.md
|-- app
|   |-- globals.css
|   |-- layout.js
|   |-- page.js
|   |-- admin
|   |   |-- page.jsx
|   |   |-- create-course
|   |   |   `-- page.jsx
|   |   |-- create-quiz
|   |   |   `-- page.jsx
|   |   |-- edit-course
|   |   |   `-- [id]
|   |   |       `-- page.jsx
|   |   |-- manage-courses
|   |   |   `-- page.jsx
|   |   `-- upload-video
|   |       `-- page.jsx
|   |-- api
|   |   |-- auth
|   |   |   |-- login
|   |   |   |   `-- route.js
|   |   |   |-- logout
|   |   |   |   `-- route.js
|   |   |   |-- me
|   |   |   |   `-- route.js
|   |   |   `-- register
|   |   |       `-- route.js
|   |   |-- courses
|   |   |   |-- route.js
|   |   |   `-- [slug]
|   |   |       `-- route.js
|   |   |-- payments
|   |   |   |-- order
|   |   |   |   `-- route.js
|   |   |   `-- verify
|   |   |       `-- route.js
|   |   |-- progress
|   |   |   `-- route.js
|   |   |-- quiz
|   |   |   |-- route.js
|   |   |   `-- [quizId]
|   |   |       |-- route.js
|   |   |       |-- attempts
|   |   |       |   `-- route.js
|   |   |       `-- submit
|   |   |           `-- route.js
|   |   |-- upload
|   |   |   `-- route.js
|   |   `-- videos
|   |       `-- route.js
|   |-- courses
|   |   |-- page.jsx
|   |   `-- [slug]
|   |       |-- page.jsx
|   |       |-- payment
|   |       |   `-- page.jsx
|   |       `-- quiz
|   |           `-- [quizId]
|   |               `-- page.jsx
|   |-- dashboard
|   |   `-- page.jsx
|   |-- login
|   |   `-- page.jsx
|   `-- register
|       `-- page.jsx
|-- components
|   |-- CourseCard.jsx
|   |-- Footer.jsx
|   |-- FormComponents.jsx
|   |-- ImageCarousel.jsx
|   |-- LandingNavbar.jsx
|   |-- LoadingStates.jsx
|   |-- Navbar.jsx
|   |-- PageTransition.jsx
|   |-- ProgressBar.jsx
|   |-- QuizInterface.jsx
|   |-- Sidebar.jsx
|   `-- VideoPlayer.jsx
|-- lib
|   |-- animations.js
|   |-- auth.js
|   |-- cloudinary.js
|   |-- course-utils.js
|   |-- db.js
|   `-- razorpay.js
|-- models
|   |-- Course.js
|   |-- Progress.js
|   |-- Quiz.js
|   |-- QuizAttempt.js
|   |-- User.js
|   `-- Video.js
`-- public
```

## How The App Works

### 1. Landing page

- `app/page.js` fetches the current user from `/api/auth/me`.
- It also fetches course data from `/api/courses`.
- The landing page shows Sign In / Get Started when the user is logged out, and a signed-in banner when the user is authenticated.

### 2. Authentication

- `POST /api/auth/register` creates a user and sets the `token` cookie.
- `POST /api/auth/login` validates credentials and sets the same cookie.
- `GET /api/auth/me` returns the current session user.
- `POST /api/auth/logout` clears the cookie.

### 3. Route protection

- `middleware.js` blocks unauthenticated access to `/dashboard/*`.
- `middleware.js` blocks non-admin users from `/admin/*`.
- The dashboard and admin pages rely on the cookie-based session, not local storage.

### 4. Course browsing and access control

- `GET /api/courses` returns all available courses.
- `GET /api/courses/[slug]` returns course metadata for everyone.
- The same route only returns video content when the current user is an admin or has purchased the course.
- Public course pages use the slug route, not an ID route.

### 5. Payments

- A student opens the course payment page at `/courses/[slug]/payment`.
- `POST /api/payments/order` creates a Razorpay order on the server.
- The client opens Razorpay checkout with the returned order payload.
- `POST /api/payments/verify` checks the Razorpay signature.
- On success, the course is added to the user's `purchasedCourses` list.

### 6. Progress tracking

- `POST /api/progress` records completed videos for an authenticated user.
- `GET /api/progress?courseId=...` returns completion counts and percentages.
- The dashboard uses this data to show course progress.

### 7. Quiz flow

- Admins create quizzes from `/admin/create-quiz`.
- `POST /api/quiz` saves quiz metadata and questions.
- `GET /api/quiz?courseId=...` lists published quizzes for a course.
- `GET /api/quiz/[quizId]` returns quiz data for the quiz page.
- `POST /api/quiz/[quizId]/submit` records a quiz attempt.
- `GET /api/quiz/[quizId]/attempts` returns the user's past attempts and best attempt.

### 8. Media uploads

- `POST /api/upload` uploads images or videos to Cloudinary.
- Admin course creation and video creation use the returned `url` and `publicId` values.
- The Cloudinary folder used by the app is `college-lms`.

## Environment Variables

Create a `.env.local` file in the project root and add the values below.

```env
MONGODB_URI=mongodb://127.0.0.1:27017/college-lms
JWT_SECRET=replace-with-a-long-random-secret

CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-cloudinary-api-key
CLOUDINARY_API_SECRET=your-cloudinary-api-secret

RAZORPAY_KEY_ID=rzp_test_or_live_key_id
RAZORPAY_KEY_SECRET=your-razorpay-key-secret
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_or_live_key_id
```

### Variable Details

- `MONGODB_URI` is required by `lib/db.js`.
- `JWT_SECRET` is used to sign and verify auth tokens.
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` are required by `lib/cloudinary.js`.
- `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` are required by `lib/razorpay.js`.
- `NEXT_PUBLIC_RAZORPAY_KEY_ID` is the only Razorpay key exposed to the browser for checkout.

## API Overview

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

### Courses

- `GET /api/courses`
- `POST /api/courses`
- `PUT /api/courses?id=<courseId>`
- `DELETE /api/courses?id=<courseId>`
- `GET /api/courses/[slug]`

### Videos

- `POST /api/videos`

### Upload

- `POST /api/upload`

### Payments

- `POST /api/payments/order`
- `POST /api/payments/verify`

### Progress

- `GET /api/progress?courseId=<courseId>`
- `POST /api/progress`

### Quiz

- `GET /api/quiz?courseId=<courseId>`
- `POST /api/quiz`
- `GET /api/quiz/[quizId]`
- `POST /api/quiz/[quizId]/submit`
- `GET /api/quiz/[quizId]/attempts`

## Local Setup

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Notes

- The app is built around App Router route handlers under `app/api`.
- Course access is controlled on the server, not only in the UI.
- Admin and student pages should always rely on `/api/auth/me` for the current session state.