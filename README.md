# AuthUI - Authentication UI Simulation

A frontend-only authentication flow simulation built with React.js. This project includes login, signup, forgot password, and protected dashboard screens. Authentication state is simulated using localStorage, allowing route protection and conditional rendering without real backend authentication.

## Features

- 🔐 **Login Page** - Sign in with email and password
- 📝 **Signup Page** - Create a new account
- 🔑 **Forgot Password** - Reset password flow
- 🛡️ **Protected Dashboard** - Accessible only when authenticated
- 💾 **localStorage Simulation** - All authentication state persisted in browser storage
- 🎨 **Modern UI** - Beautiful gradient design with smooth animations

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

## Usage

1. **Sign Up**: Create a new account by clicking "Sign up" on the login page
2. **Login**: Use your credentials to sign in
3. **Dashboard**: Access the protected dashboard after logging in
4. **Logout**: Click the logout button to sign out
5. **Forgot Password**: Use the forgot password link to reset your password

## Project Structure

```
AuthUI/
├── src/
│   ├── components/
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── ForgotPassword.jsx
│   │   ├── Dashboard.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── Auth.css
│   │   └── Dashboard.css
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
└── README.md
```

## Technologies Used

- **React** - UI library
- **React Router** - Client-side routing
- **Vite** - Build tool and dev server
- **localStorage** - Client-side storage for authentication simulation

## Notes

- This is a **frontend-only** simulation. No real backend authentication is involved.
- All user data is stored in the browser's localStorage.
- Authentication state persists across page refreshes.
- This project is for demonstration purposes only.

## License

MIT

