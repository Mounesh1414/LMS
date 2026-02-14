import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, GraduationCap, BookOpen, BarChart3, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useForm } from '../hooks/useCustomHooks';
import { validateUtils } from '../utils/helpers';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, error, clearError } = useAuth();
  const [showPassword, setShowPassword] = React.useState(false);
  const [apiError, setApiError] = React.useState(null);

  const validateForm = {
    email: (value) => {
      if (!value) return 'Email is required';
      if (!validateUtils.isEmail(value)) return 'Invalid email format';
      return '';
    },
    password: (value) => {
      if (!value) return 'Password is required';
      if (value.length < 6) return 'Password must be at least 6 characters';
      return '';
    },
  };

  const {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useForm(
    { email: '', password: '' },
    async (formValues) => {
      setApiError(null);
      clearError();
      try {
        const response = await login(formValues.email, formValues.password);
        const user = response?.user ?? response;
        const userRole = user?.role || response?.role || 'student';
        const dashboardRoutes = {
          student: '/student/dashboard',
          trainer: '/trainer/dashboard',
          institute_admin: '/institute-admin/dashboard',
          super_admin: '/super-admin/dashboard',
          support: '/support/dashboard',
        };
        const redirectUrl = dashboardRoutes[userRole] || '/student/dashboard';
        setTimeout(() => navigate(redirectUrl, { replace: true }), 400);
      } catch (err) {
        setApiError(err.message || 'Login failed. Please try again.');
      }
    },
    validateForm
  );

  const displayError = apiError || error;
  const isFormValid = values.email && values.password && !Object.values(errors).some(Boolean);

  return (
    <div className="min-h-screen flex">
      {/* Left: Branding & value proposition */}
      <div className="hidden lg:flex lg:w-[52%] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex-col justify-between p-12 xl:p-16">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center">
              <GraduationCap className="w-7 h-7 text-emerald-400" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">Smart LMS</span>
          </div>
        </div>
        <div>
          <h1 className="text-3xl xl:text-4xl font-bold text-white leading-tight max-w-md">
            One platform for learning, teaching, and growth.
          </h1>
          <p className="mt-4 text-slate-400 text-lg max-w-sm">
            Manage courses, track progress, and engage your institute with a single, secure system.
          </p>
          <ul className="mt-10 space-y-5">
            {[
              { icon: BookOpen, text: 'Structured courses and assessments' },
              { icon: BarChart3, text: 'Real-time analytics and reports' },
              { icon: Shield, text: 'Role-based access and security' },
            ].map((item) => (
              <li key={item.text} className="flex items-center gap-3 text-slate-300">
                <item.icon className="w-5 h-5 text-emerald-400/90 flex-shrink-0" />
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-slate-500 text-sm">
          © 2026 Smart LMS. All rights reserved.
        </p>
      </div>

      {/* Right: Login form */}
      <div className="w-full lg:w-[48%] flex items-center justify-center p-6 sm:p-10 bg-slate-50">
        <div className="w-full max-w-[400px]">
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-lg bg-emerald-600 flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-slate-900">Smart LMS</span>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mb-1">Welcome back</h2>
          <p className="text-slate-500 text-sm mb-8">Sign in to your account to continue</p>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm shadow-slate-200/50 p-8">
            {displayError && (
              <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3">
                <p className="text-red-700 text-sm font-medium flex-1">{displayError}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Email address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="you@institute.edu"
                    className={`w-full pl-11 pr-4 py-3 rounded-xl border bg-slate-50/50 focus:bg-white transition-colors outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 ${
                      touched.email && errors.email ? 'border-red-300' : 'border-slate-200'
                    }`}
                  />
                </div>
                {touched.email && errors.email && (
                  <p className="mt-1.5 text-sm text-red-600">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={values.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="••••••••"
                    className={`w-full pl-11 pr-12 py-3 rounded-xl border bg-slate-50/50 focus:bg-white transition-colors outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 ${
                      touched.password && errors.password ? 'border-red-300' : 'border-slate-200'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {touched.password && errors.password && (
                  <p className="mt-1.5 text-sm text-red-600">{errors.password}</p>
                )}
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" />
                  <span className="text-slate-600">Remember me</span>
                </label>
                <Link to="/forgot-password" className="font-medium text-emerald-600 hover:text-emerald-700">
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || !isFormValid}
                className="w-full py-3.5 px-4 rounded-xl font-semibold text-white bg-slate-900 hover:bg-slate-800 focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                    Signing in...
                  </>
                ) : (
                  'Sign in'
                )}
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-slate-100">
              <p className="text-xs font-medium text-slate-500 mb-2">Demo access (no backend)</p>
              <div className="text-xs text-slate-600 space-y-1 bg-slate-50 rounded-lg p-3">
                <p><span className="font-medium text-slate-700">Student:</span> student@demo.com / demo123</p>
                <p><span className="font-medium text-slate-700">Others:</span> trainer@demo.com, admin@demo.com, super@demo.com, support@demo.com — same password</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
