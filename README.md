# Smart LMS - Frontend (Consolidated)

A high-quality, production-ready Learning Management System frontend built with React, Vite, and Tailwind CSS.

## Features

✨ **Core Features**
- 🔐 Secure authentication and authorization
- 👥 Multi-role user management (Super Admin, Institute Admin, Trainer, Student, Support)
- 📚 Course management and learning content
- 📊 Progress tracking and analytics
- 🎯 Assessments and quizzes
- 📋 Assignment management
- 📢 Announcements and notifications
- 🎓 Certificate tracking
- 💬 Support ticket system
- 📱 Fully responsive design

🏗️ **Technical Highlights**
- **Performance**: Optimized with Vite for fast development and production builds
- **Code Quality**: Clean architecture with custom hooks and utility functions
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Type Safety**: Ready for TypeScript integration
- **Scalability**: Modular component structure for easy expansion
- **Accessibility**: Built with semantic HTML and ARIA labels
- **Styling**: Tailwind CSS for consistent and responsive design

## Project Structure

```
frontend-consolidated/
├── src/
│   ├── components/          # React components
│   │   ├── Auth/           # Authentication components
│   │   ├── Student/        # Student-specific components
│   │   ├── Trainer/        # Trainer-specific components
│   │   ├── InstituteAdmin/  # Admin-specific components
│   │   ├── SuperAdmin/      # Super admin components
│   │   └── Support/         # Support components
│   ├── context/             # React context (Auth, Theme, etc.)
│   ├── hooks/               # Custom React hooks
│   ├── services/            # API services and axios client
│   ├── utils/               # Utility functions
│   ├── constants/           # App constants and config
│   ├── styles/              # Global styles
│   ├── App.jsx              # Root component
│   └── main.jsx             # Entry point
├── public/                  # Static assets
├── .env.example            # Environment variables template
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── eslint.config.js        # ESLint configuration
├── postcss.config.js       # PostCSS configuration
├── package.json            # Dependencies
└── README.md               # This file
```

## Installation

### Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0 or yarn >= 3.0.0

### Setup Steps

1. **Clone and navigate to the project:**
```bash
cd frontend-consolidated
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create environment file:**
```bash
cp .env.example .env.local
```

4. **Update .env.local with your configuration:**
```
VITE_API_URL=http://localhost:3000/api
```

5. **Start development server:**
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint

# Fix ESLint issues
npm run lint:fix

# Type checking (when TypeScript is configured)
npm run type-check
```

## API Integration

### API Structure

All API calls go through the centralized `apiClient` in `src/services/api.js`:

```javascript
import { authAPI, usersAPI, coursesAPI } from '@/services/api';

// Login
const response = await authAPI.login(email, password);

// Get all courses
const courses = await coursesAPI.getAll({ page: 1, limit: 10 });

// Enroll in course
await coursesAPI.enroll(courseId);
```

### Authenticated Requests

The API client automatically:
- Adds Bearer token to request headers
- Handles 401 responses by clearing auth and redirecting to login
- Provides error handling with user-friendly messages

### Adding New API Endpoints

1. Add the endpoint in `src/services/api.js`:
```javascript
export const exampleAPI = {
  getAll: async (params = {}) => {
    return apiClient.get('/example', { params });
  },
  
  getById: async (id) => {
    return apiClient.get(`/example/${id}`);
  },
};
```

2. Use in components:
```javascript
import { exampleAPI } from '@/services/api';

const { data, loading, error, execute } = useAsync(
  () => exampleAPI.getAll(),
  true
);
```

## Hooks & Utilities

### Custom Hooks

- **`useAuth()`** - Access authentication state and methods
- **`useAsync(fn, immediate)`** - Handle async operations with loading/error states
- **`useForm(initial, submit, validate)`** - Form management with validation
- **`useLocalStorage(key, initial)`** - Persist state to localStorage
- **`useDebounce(value, delay)`** - Debounce values
- **`usePagination(items, perPage)`** - Handle pagination
- **`useWindowSize()`** - Track window dimensions
- **`useInView(ref, options)`** - Check if element is in viewport

### Utility Functions

**String Utils:**
```javascript
import { stringUtils } from '@/utils/helpers';

stringUtils.capitalize('hello');        // 'Hello'
stringUtils.truncate('long text', 10);  // 'long tex...'
stringUtils.slugify('Hello World');     // 'hello-world'
```

**Validation Utils:**
```javascript
import { validateUtils } from '@/utils/helpers';

validateUtils.isEmail('user@example.com');       // true
validateUtils.isStrongPassword('Pass123!@#');    // true
validateUtils.isValidPhone('+1-555-0123');       // true
```

**Date Utils:**
```javascript
import { dateUtils } from '@/utils/helpers';

dateUtils.formatDate(new Date());           // 'Feb 14, 2026'
dateUtils.getRelativeTime(new Date());      // '2 minutes ago'
dateUtils.isPast(someDate);                 // true/false
```

More utilities available for arrays, objects, numbers, and localStorage.

## Authentication Flow

1. **Login**: User enters credentials → Validated → Sent to backend
2. **Token Storage**: JWT token stored in localStorage
3. **Auto Auth Check**: App checks for token on mount
4. **Protected Routes**: Routes check authentication and user role
5. **Token Refresh**: 401 responses trigger logout and redirect to login
6. **Logout**: Token removed, user redirected to login

### Using useAuth Hook

```javascript
import { useAuth } from '@/context/AuthContext';

function MyComponent() {
  const { user, isAuthenticated, login, logout, hasRole } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" />;

  if (hasRole('student')) {
    return <StudentDashboard />;
  }

  return null;
}
```

## Component Examples

### Protected Route
```javascript
<Route element={<ProtectedRoute allowedRoles={['student']} />}>
  <Route path="/student/*" element={<StudentLayout />} />
</Route>
```

### Using useForm Hook
```javascript
const { values, errors, handleChange, handleSubmit } = useForm(
  { email: '', password: '' },
  async (data) => {
    await login(data.email, data.password);
  },
  {
    email: (v) => validateUtils.isEmail(v) ? '' : 'Invalid email',
    password: (v) => v.length >= 6 ? '' : 'Too short'
  }
);
```

### Using useAsync Hook
```javascript
const { data: courses, loading, error } = useAsync(
  () => coursesAPI.getAll(),
  true
);

if (loading) return <LoadingSpinner />;
if (error) return <ErrorMessage error={error} />;
return <CourseList courses={data} />;
```

## Error Handling

The app provides comprehensive error handling:

1. **API Errors**: Caught by interceptors, user-friendly messages displayed
2. **Form Errors**: Real-time validation with field-level error messages
3. **Auth Errors**: 401s automatically handled, user redirected
4. **Network Errors**: Handled gracefully with retry options

### Displaying Errors

```javascript
const { error } = useAuth();

return (
  <>
    {error && (
      <div className="alert alert-error">
        {error}
      </div>
    )}
  </>
);
```

## Styling

The project uses **Tailwind CSS** for styling with a custom configuration:

- **Colors**: Green theme (matching LMS branding)
- **Responsive Design**: Mobile-first approach
- **Dark Mode**: Ready for implementation

### Custom Tailwind Classes

```javascript
import { classUtils } from '@/utils/helpers';

// Merge classes
classUtils.merge('px-4', 'py-2', 'bg-blue-500'); // Combined string

// Conditional classes
classUtils.conditional(
  'px-4 py-2',
  { 'disabled': isDisabled, 'active': isActive }
);
```

## Performance Optimization

1. **Code Splitting**: Routes lazy-loaded for faster initial load
2. **Image Optimization**: Use `<picture>` tags and `srcset` attributes
3. **Memoization**: Components memoized to prevent unnecessary re-renders
4. **Bundle Analysis**: Monitor bundle size with `npm run build`

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile: iOS 12+, Android 8+

## Security Best Practices

1. ✅ JWT tokens stored securely
2. ✅ CORS configured properly
3. ✅ Input validation on all forms
4. ✅ Sensitive data not logged in production
5. ✅ HTTPS enforced in production
6. ✅ CSP headers configured

## Troubleshooting

### Port Already in Use
```bash
# Use different port
npm run dev -- --port 3000
```

### API Connection Issues
1. Check `VITE_API_URL` in `.env.local`
2. Ensure backend server is running
3. Check CORS configuration on backend
4. Verify network connectivity

### Build Size Large
```bash
# Analyze bundle
npm run build -- --analyze
```

## Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit changes (`git commit -m 'Add amazing feature'`)
3. Push to branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Support

For support, email support@lms.com or open an issue in the repository.

---

**Built with ❤️ for seamless learning management**
