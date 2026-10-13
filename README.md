<div align="center">

# 🔐 Password Manager

**A self-hosted password vault built with Next.js, MongoDB and AES encryption.**

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)

### [🚀 Live demo](https://password-manager-or8atao40-7skys-projects.vercel.app/)

</div>

---

## 📸 Screenshots

### Your vault

![Your vault](docs/screenshots/panel.png)

### Adding a password

![Add password dialog](docs/screenshots/panel-dialog.png)

### On your phone

![Vault on mobile](docs/screenshots/panel-mobile.png)

### Landing page

![Landing page](docs/screenshots/landing.png)

### Sign in and sign up

| Sign in | Sign up |
| :-----: | :-----: |
| ![Sign in](docs/screenshots/login.png) | ![Sign up](docs/screenshots/signup.png) |

---

## ✨ Features

- 👤 **Accounts**: sign up and log in. Account passwords are hashed with **bcrypt**.
- 🍪 **Sessions**: a signed **JWT** in an `httpOnly`, `sameSite=strict` cookie, valid for 7 days.
- 🔒 **Encrypted vault**: every saved password is encrypted with **AES** before it reaches the database.
- 🎲 **Password generator**: create strong random passwords in one click.
- 💪 **Strength rating**: every entry is rated weak, medium or strong.
- 🗂️ **Categories and search**: `personal`, `work`, `finance` and `device`, plus instant search.
- 📱 **Responsive**: works on phones, tablets and desktops.

## 🧱 Tech stack

| Layer    | Tools                                                           |
| -------- | --------------------------------------------------------------- |
| Frontend | Next.js 15 (App Router), React 19, Tailwind CSS 4, lucide-react |
| Backend  | Next.js Route Handlers, Mongoose                                |
| Security | bcryptjs, jsonwebtoken, crypto-js (AES)                         |

## 🚀 Getting started

### 1. Requirements

- Node.js 20 or newer
- A MongoDB database, either local or [MongoDB Atlas](https://www.mongodb.com/atlas)

### 2. Install

```bash
git clone https://github.com/7sky-dev/PASSWORD_MANAGER.git
cd PASSWORD_MANAGER
npm install
```

### 3. Configure environment

```bash
cp .env.example .env
```

Then fill in the values:

| Variable         | Description                                        |
| ---------------- | -------------------------------------------------- |
| `MONGODB_URI`    | MongoDB connection string                          |
| `JWT_SECRET`     | Long random string used to sign login tokens       |
| `ENCRYPTION_KEY` | Long random string used to encrypt saved passwords |

Generate strong secrets with:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

> ⚠️ **Back up your `ENCRYPTION_KEY`.** If you lose or change it, nobody can read the passwords already saved.

### 4. Run

```bash
npm run dev
```

Then open **http://localhost:3000**.

## 📜 Scripts

| Command                        | What it does                                 |
| ------------------------------ | -------------------------------------------- |
| `npm run dev`                  | Start the dev server (Turbopack)             |
| `npm run build`                | Build for production                         |
| `npm start`                    | Run the production build                     |
| `npm run lint`                 | Lint with ESLint                             |
| `npm run seed:demo -- <email>` | Add 10 demo passwords to an existing account |

## 🗺️ Project structure

```text
├── middleware.ts             Route protection (JWT check)
├── scripts/seed-demo.mts     Demo data for screenshots
└── src/
    ├── app/
    │   ├── api/
    │   │   ├── signup/       POST    create account
    │   │   ├── login/        POST    sign in, set cookie
    │   │   ├── logout/       POST    clear cookie
    │   │   ├── check-token/  GET     validate session
    │   │   └── passwords/    GET / POST / PUT / DELETE vault entries
    │   ├── login/            Sign in page
    │   ├── signup/           Sign up page
    │   ├── panel/            The vault
    │   └── page.tsx          Landing page
    ├── components/           Logo, auth card, UI primitives
    ├── lib/                  MongoDB connection, password helpers
    └── models/               User and Password schemas
```

## 🔌 API

All `/api/passwords` routes require the `token` cookie.

| Method   | Endpoint                 | Body / Query                                      |
| -------- | ------------------------ | ------------------------------------------------- |
| `POST`   | `/api/signup`            | `{ name, email, password }`                       |
| `POST`   | `/api/login`             | `{ email, password }`                             |
| `POST`   | `/api/logout`            | No body                                           |
| `GET`    | `/api/passwords`         | Returns your decrypted entries                    |
| `POST`   | `/api/passwords`         | `{ title, password, username?, url?, category? }` |
| `PUT`    | `/api/passwords`         | `{ id, ...fields to change }`                     |
| `DELETE` | `/api/passwords?id=<id>` | No body                                           |

## ☁️ Deploy

Works out of the box on [Vercel](https://vercel.com). Import the repo and add the three environment variables in the project settings.

---

<p align="center">Made with ❤️ and Next.js</p>
