# User Dashboard - Better Auth & MongoDB

A modern, secure authentication system built with Next.js 16, Better Auth, and MongoDB. Features email/password authentication with a fully responsive dashboard for managing user profiles.

## ✨ Features

- 🔐 **Secure Authentication**: Email & password authentication powered by Better Auth
- 📊 **User Dashboard**: View and edit profile information
- 🎨 **Modern UI**: Built with shadcn/ui components and Tailwind CSS
- 📱 **Fully Responsive**: Mobile-first design that works on all devices
- 🔄 **Real-time Updates**: Session management with automatic state synchronization
- 🚀 **Route Protection**: Proxy-based route protection for secure pages
- ✅ **Type Safe**: Full TypeScript support throughout the application
- 🧪 **Tested**: Comprehensive unit tests with Jest and React Testing Library

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Authentication**: Better Auth 1.4.4
- **Database**: MongoDB 7.0
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS 4
- **Language**: TypeScript 5
- **Testing**: Jest + React Testing Library
- **Notifications**: Sonner (Toast notifications)

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js 20.x or later
- MongoDB running locally on port 27017 (or configure your connection string)
- npm or yarn package manager

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Kishan-Agarwal-28/userdash.git
cd userdash/my-app
```

### 2. Install dependencies

```bash
npm install --legacy-peer-deps
```

Note: `--legacy-peer-deps` is required due to Next.js 16 peer dependency conflicts with Better Auth.

### 3. Start MongoDB

Make sure MongoDB is running locally:

```bash
# If using MongoDB installed locally
mongod

# Or if using Docker
docker run -d -p 27017:27017 --name mongodb mongo:7.0
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📁 Project Structure

```
my-app/
├── app/
│   ├── api/auth/[...all]/     # Better Auth API routes
│   ├── dashboard/              # Protected dashboard page
│   ├── login/                  # Login page
│   ├── signup/                 # Signup page
│   ├── layout.tsx              # Root layout with Toaster
│   └── page.tsx                # Landing page
├── components/
│   ├── login-form.tsx          # Login form component
│   ├── signup-form.tsx         # Signup form component
│   └── ui/                     # shadcn/ui components
├── lib/
│   ├── auth.ts                 # Better Auth server configuration
│   ├── auth-client.ts          # Better Auth client setup
│   └── utils.ts                # Utility functions
├── __tests__/                  # Unit tests
├── proxy.ts                    # Route protection middleware
└── package.json
```

## 🔑 Authentication Flow

### Sign Up
1. Navigate to `/signup`
2. Fill in name, email, password, and optional profile image
3. Upon successful signup, automatically redirected to dashboard

### Login
1. Navigate to `/login`
2. Enter email and password
3. Optional "Remember Me" checkbox
4. Redirected to dashboard on success

### Dashboard
- View profile information (name, email, profile picture)
- Edit profile details
- View session information
- Logout functionality

## 🧪 Testing

Run the test suite:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

**Test Coverage:**
- Login form component tests
- Signup form component tests
- UI component tests
- Utility function tests

## 📦 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm test             # Run Jest tests
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Generate test coverage report
```

## 🔒 Security Features

- ✅ Password hashing (handled by Better Auth)
- ✅ Session-based authentication
- ✅ CSRF protection
- ✅ Route protection via proxy
- ✅ Secure cookie handling
- ✅ MongoDB transactions disabled (for standalone instances)

## 🎨 UI Components

The project uses shadcn/ui components:
- Button
- Card
- Input
- Label
- Checkbox
- Toaster (Sonner)

All components are fully customizable via Tailwind CSS.

## 📝 Configuration

### MongoDB Connection

Edit `lib/auth.ts` to configure your MongoDB connection:

```typescript
const client = new MongoClient("mongodb://localhost:27017/database");
```

### Authentication Options

Better Auth is configured in `lib/auth.ts`:

```typescript
export const auth = betterAuth({
    database: mongodbAdapter(db),
    emailAndPassword: {
        enabled: true,
    }
});
```

## 🐛 Known Issues

- **Source map warnings**: Harmless warnings from MongoDB and Better Auth dependencies
- **Next.js peer dependencies**: Requires `--legacy-peer-deps` for installation

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- [Better Auth](https://www.better-auth.com/) - Authentication framework
- [shadcn/ui](https://ui.shadcn.com/) - UI components
- [Next.js](https://nextjs.org/) - React framework
- [MongoDB](https://www.mongodb.com/) - Database

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

Built with ❤️ using Next.js and Better Auth
