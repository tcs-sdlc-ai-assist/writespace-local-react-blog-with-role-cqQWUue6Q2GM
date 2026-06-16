# WriteSpace

A fully local, role-based blog platform built with React. No backend, no database — all data persists in localStorage.

## Features

- Role-based access (Admin/User)
- Blog CRUD with ownership
- Admin dashboard with stats
- User management
- Responsive Tailwind CSS UI
- Client-side routing
- Vercel-ready deployment

## Tech Stack

- React 18+
- Vite
- Tailwind CSS
- React Router v6
- localStorage

## Getting Started

```bash
npm install
npm run dev
```

## Demo Credentials

- **Admin:** username `admin`, password `adminpass`
- Or register a new account.

## Project Structure

```
generated_code/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── Avatar.jsx
    │   ├── BlogCard.jsx
    │   ├── Navbar.jsx
    │   ├── ProtectedRoute.jsx
    │   ├── PublicNavbar.jsx
    │   ├── StatCard.jsx
    │   └── UserRow.jsx
    ├── pages/
    │   ├── AdminDashboard.jsx
    │   ├── Home.jsx
    │   ├── LandingPage.jsx
    │   ├── LoginPage.jsx
    │   ├── ReadBlog.jsx
    │   ├── RegisterPage.jsx
    │   ├── UserManagement.jsx
    │   └── WriteBlog.jsx
    └── utils/
        ├── auth.js
        └── storage.js
```

## Deployment

```bash
npm run build
```

Deploy the `dist/` folder to Vercel. The included `vercel.json` handles SPA routing.

## License

This project is private and proprietary.
