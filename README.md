# Vishwa R P – Personal Portfolio

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)](https://mongoosejs.com/)
[![Deployed on Render](https://img.shields.io/badge/Deployed%20on-Render-46E3B7?logo=render&logoColor=white)](https://render.com/)

Personal portfolio of **Vishwa R P**, an Electrical & Electronics Engineering student and aspiring Software Engineer. The site presents professional experience, education, projects, skills, certificates, and contact information, with a private content management system (CMS) for managing portfolio data.

## Live Demo

[Visit the portfolio](https://vishwa-portfolio-4ylr.onrender.com/)

## Key Features

- Responsive personal portfolio website.
- Projects, skills, education, and experience sections.
- Public certificates section with certificate links and available documents.
- Resume viewing and downloading.
- Contact form with a protected admin message inbox.
- Admin login and protected CMS dashboard.
- CMS management for projects, certificates, skills, education, experience, and profile information.
- Cloudinary uploads for portfolio images and documents.
- Public portfolio content served through the Express API and MongoDB.

## Technology Stack

| Area | Technologies |
| --- | --- |
| Frontend | React, TypeScript, Vite, Tailwind CSS |
| Backend | Node.js, Express |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT |
| Media storage | Cloudinary |
| Hosting | Render |

## Project Structure

```text
.
├── client/
│   ├── public/                 # Static frontend assets
│   └── src/
│       ├── components/         # Shared layout and UI components
│       ├── hooks/              # React hooks
│       ├── lib/                # API client, utilities, and portfolio data
│       └── pages/              # Public pages and admin dashboard pages
├── server/
│   ├── middleware/             # Upload and request middleware
│   ├── models/                 # Mongoose models
│   ├── api.ts                  # CMS and public API routes
│   ├── db.ts                   # MongoDB connection
│   ├── index.ts                # Express application and server entry point
│   ├── seed.ts                 # Optional initial database seeding
│   └── static.ts               # Production frontend serving
├── shared/                     # Shared application schemas and types
├── script/
│   └── build.ts                # Production build script
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Local Installation

### Prerequisites

- Node.js 20 or later
- npm
- MongoDB connection URI
- Cloudinary account credentials for media uploads

### Setup

```bash
git clone https://github.com/vishwa-06085/vishwa-portfolio.git
cd vishwa-portfolio
npm install
```

Configure the required environment variables in a local `.env` file or through your environment. Do not commit credentials or secret values. See [Environment Variables](#environment-variables).

Start the combined Express and Vite development application:

```bash
npm run dev
```

The development server uses port `5000` by default; it can use the `PORT` environment variable when provided.

Create a production build:

```bash
npm run build
```

Start the production server after building:

```bash
npm start
```

## Environment Variables

Configure these variable names in your local environment or deployment settings:

- `MONGODB_URI`
- `JWT_SECRET`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `ADMIN_PASSWORD`

`ADMIN_PASSWORD` is required when the seed script creates an initial admin account. Never publish or commit actual credentials.

## Admin Access

- Admin login: [`/admin/login`](https://vishwa-portfolio-4ylr.onrender.com/admin/login)
- Protected dashboard: `/admin`

No default credentials are published. Use the account configured for your environment.

## Deployment

The application is deployed on Render as a **single Express web service** serving both the API and the built React frontend. MongoDB Atlas provides database hosting, and Cloudinary stores uploaded media. Configure the required environment variables in the Render service settings; do not put secrets in source control.

## Author

**Vishwa R P**

- GitHub: [vishwa-06085](https://github.com/vishwa-06085)
- Email: [vishwa.r.p06085@gmail.com](mailto:vishwa.r.p06085@gmail.com)
