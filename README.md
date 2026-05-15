# NovaCart Premium Full Stack E-Commerce

Premium dark-theme e-commerce application with a React/MUI client and Node/Express/MongoDB API.

## Structure

- `client/` React, React Router, Redux Toolkit, MUI v5, Framer Motion, Axios
- `server/` Express, MongoDB, Mongoose, JWT, bcryptjs, role-based APIs

## Setup

```bash
npm run install:all
copy server\.env.example server\.env
npm run dev
```

Update `server/.env` with your MongoDB Atlas URI and JWT secret before running against production data.

## Default URLs

- Client: `http://localhost:5173`
- API: `http://localhost:5000/api`
