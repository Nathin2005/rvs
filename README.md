# College Student Portal

A comprehensive web application for college student academic and administrative management built with React, TypeScript, and Tailwind CSS.

## Features

- **Role-based Authentication** - Separate interfaces for Students, Faculty, and Administrators
- **Dashboard** - Personalized dashboard with attendance, fees, and results overview
- **Attendance Management** - Faculty can mark attendance, students can view records
- **Fee Management** - Multiple payment gateway integration with receipt generation
- **Marks & Assessment** - Comprehensive marks entry and result publication system
- **Profile Management** - Request-based profile updates with admin approval
- **Notifications** - Multi-channel notification system (in-app, email, SMS)
- **Reporting** - Advanced analytics and reporting for all user roles

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Routing**: React Router v6
- **State Management**: React Query (TanStack Query)
- **Forms**: React Hook Form with Zod validation
- **HTTP Client**: Axios with interceptors
- **Testing**: Vitest, React Testing Library, fast-check (Property-based testing)
- **Build Tool**: Vite
- **Linting**: ESLint with TypeScript support

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd college-student-portal
```

2. Install dependencies:
```bash
npm install
```

3. Copy environment variables:
```bash
cp .env.example .env
```

4. Update the `.env` file with your API base URL and other configuration.

5. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run test` - Run tests
- `npm run test:ui` - Run tests with UI
- `npm run test:coverage` - Run tests with coverage report

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── auth/           # Authentication components
│   ├── layout/         # Layout components (Header, Sidebar)
│   └── ui/             # Basic UI components
├── contexts/           # React contexts (Auth, etc.)
├── hooks/              # Custom React hooks
├── pages/              # Page components
│   ├── auth/           # Authentication pages
│   └── dashboard/      # Dashboard pages
├── services/           # API services
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
└── test/               # Test setup and utilities
```

## Authentication

The application uses JWT-based authentication with role-based access control (RBAC). Users can log in as:

- **Student** - View attendance, fees, marks, and results
- **Faculty** - Mark attendance, enter marks, view reports
- **Administrator** - Full system access and management

## API Integration

The frontend communicates with a REST API backend. The API client includes:

- Automatic token refresh
- Request/response interceptors
- Error handling
- Loading states

## Testing

The project uses a dual testing approach:

- **Unit Tests** - Jest/Vitest with React Testing Library for component testing
- **Property-Based Tests** - fast-check for testing universal properties

Run tests with:
```bash
npm run test
```

## Contributing

1. Follow the existing code style and conventions
2. Write tests for new features
3. Update documentation as needed
4. Ensure all tests pass before submitting

## License

This project is licensed under the MIT License.