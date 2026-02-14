import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { AppDataProvider } from './context/AppDataContext'
import ProtectedRoute from './components/ProtectedRoute'
import LoginPage from './components/LoginPage'
import ForgotPasswordPage from './components/ForgotPasswordPage'
import ResetPasswordPage from './components/ResetPasswordPage'

// Lazy load layouts and student pages
const StudentLayout = React.lazy(() => import('./components/Student/StudentLayout'))
const StudentDashboard = React.lazy(() => import('./components/Student/StudentDashboard'))
const MyCourses = React.lazy(() => import('./components/Student/MyCourses'))
const LearningContent = React.lazy(() => import('./components/Student/LearningContent'))
const LessonProgress = React.lazy(() => import('./components/Student/LessonProgress'))
const TestsQuizzes = React.lazy(() => import('./components/Student/TestsQuizzes'))
const Assignments = React.lazy(() => import('./components/Student/Assignments'))
const ResultsFeedback = React.lazy(() => import('./components/Student/ResultsFeedback'))
const Certificates = React.lazy(() => import('./components/Student/Certificates'))
const StudentAnnouncements = React.lazy(() => import('./components/Student/StudentAnnouncements'))
const AttendanceView = React.lazy(() => import('./components/Student/AttendanceView'))
const StudentProfile = React.lazy(() => import('./components/Student/StudentProfile'))
const StudentSupport = React.lazy(() => import('./components/Student/StudentSupport'))
const StudentNotifications = React.lazy(() => import('./components/Student/StudentNotifications'))
const TrainerLayout = React.lazy(() => import('./components/Trainer/TrainerLayout'))
const TrainerDashboard = React.lazy(() => import('./components/Trainer/TrainerDashboard'))
const InstituteAdminLayout = React.lazy(() => import('./components/InstituteAdmin/InstituteAdminLayout'))
const InstituteAdminDashboard = React.lazy(() => import('./components/InstituteAdmin/InstituteAdminDashboard'))
const InstituteDepartments = React.lazy(() => import('./components/InstituteAdmin/Departments'))
const InstituteUsersRoles = React.lazy(() => import('./components/InstituteAdmin/UsersRoles'))
const InstituteCourses = React.lazy(() => import('./components/InstituteAdmin/Courses'))
const InstituteReports = React.lazy(() => import('./components/InstituteAdmin/Reports'))
const InstituteSettings = React.lazy(() => import('./components/InstituteAdmin/Settings'))
const InstituteProfile = React.lazy(() => import('./components/InstituteAdmin/Profile'))
const InstituteNotifications = React.lazy(() => import('./components/InstituteAdmin/Notifications'))
const SuperAdminLayout = React.lazy(() => import('./components/SuperAdmin/SuperAdminLayout'))
const SuperAdminDashboard = React.lazy(() => import('./components/SuperAdmin/SuperAdminDashboard'))
const SuperAdminColleges = React.lazy(() => import('./components/SuperAdmin/Colleges'))
const SuperAdminTrainers = React.lazy(() => import('./components/SuperAdmin/Trainers'))
const SuperAdminStudents = React.lazy(() => import('./components/SuperAdmin/Students'))
const SuperAdminPrograms = React.lazy(() => import('./components/SuperAdmin/Programs'))
const SuperAdminReports = React.lazy(() => import('./components/SuperAdmin/SuperAdminReports'))
const SuperAdminSystemSetting = React.lazy(() => import('./components/SuperAdmin/SystemSetting'))
const SupportLayout = React.lazy(() => import('./components/Support/SupportLayout'))
const SupportDashboard = React.lazy(() => import('./components/Support/SupportDashboard'))
const SupportTickets = React.lazy(() => import('./components/Support/SupportTickets'))

// Placeholder for trainer sections not yet built
const PlaceholderPage = ({ title, subtitle = 'This section is under development.' }) => (
  <div className="p-8 max-w-4xl mx-auto">
    <h1 className="text-2xl font-bold text-gray-900 mb-2">{title}</h1>
    <p className="text-gray-600">{subtitle}</p>
  </div>
)

// Fallback component
const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="flex flex-col items-center space-y-4">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      <p className="text-gray-600">Loading...</p>
    </div>
  </div>
)

function App() {
  return (
    <AuthProvider>
      <AppDataProvider>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

        {/* Student Routes */}
        <Route element={<ProtectedRoute allowedRoles={['student']} />}>
          <Route path="student" element={<React.Suspense fallback={<LoadingFallback />}><StudentLayout /></React.Suspense>}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<StudentDashboard />} />
            <Route path="courses" element={<MyCourses />} />
            <Route path="learning-content" element={<LearningContent />} />
            <Route path="lesson-progress" element={<LessonProgress />} />
            <Route path="tests" element={<TestsQuizzes />} />
            <Route path="assignments" element={<Assignments />} />
            <Route path="results" element={<ResultsFeedback />} />
            <Route path="certificates" element={<Certificates />} />
            <Route path="announcements" element={<StudentAnnouncements />} />
            <Route path="attendance" element={<AttendanceView />} />
            <Route path="profile" element={<StudentProfile />} />
            <Route path="support" element={<StudentSupport />} />
            <Route path="notifications" element={<StudentNotifications />} />
            <Route path="course/:courseId" element={<MyCourses />} />
          </Route>
        </Route>

        {/* Trainer Routes */}
        <Route element={<ProtectedRoute allowedRoles={['trainer']} />}>
          <Route path="trainer" element={<React.Suspense fallback={<LoadingFallback />}><TrainerLayout /></React.Suspense>}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<TrainerDashboard />} />
            <Route path="courses" element={<PlaceholderPage title="My Courses" />} />
            <Route path="students" element={<PlaceholderPage title="Students" />} />
            <Route path="assessments" element={<PlaceholderPage title="Assessments" />} />
            <Route path="assignments" element={<PlaceholderPage title="Assignments" />} />
            <Route path="announcements" element={<PlaceholderPage title="Announcements" />} />
            <Route path="profile" element={<PlaceholderPage title="Profile" />} />
          </Route>
        </Route>

        {/* Institute Admin Routes */}
        <Route element={<ProtectedRoute allowedRoles={['institute_admin']} />}>
          <Route path="institute-admin" element={<React.Suspense fallback={<LoadingFallback />}><InstituteAdminLayout /></React.Suspense>}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<InstituteAdminDashboard />} />
            <Route path="departments" element={<InstituteDepartments />} />
            <Route path="users" element={<InstituteUsersRoles />} />
            <Route path="courses" element={<InstituteCourses />} />
            <Route path="reports" element={<InstituteReports />} />
            <Route path="notifications" element={<InstituteNotifications />} />
            <Route path="settings" element={<InstituteSettings />} />
            <Route path="profile" element={<InstituteProfile />} />
          </Route>
        </Route>

        {/* Super Admin Routes */}
        <Route element={<ProtectedRoute allowedRoles={['super_admin']} />}>
          <Route path="super-admin" element={<React.Suspense fallback={<LoadingFallback />}><SuperAdminLayout /></React.Suspense>}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<SuperAdminDashboard />} />
            <Route path="colleges" element={<SuperAdminColleges />} />
            <Route path="trainers" element={<SuperAdminTrainers />} />
            <Route path="students" element={<SuperAdminStudents />} />
            <Route path="programs" element={<SuperAdminPrograms />} />
            <Route path="reports" element={<SuperAdminReports />} />
            <Route path="system-setting" element={<SuperAdminSystemSetting />} />
          </Route>
        </Route>

        {/* Support Routes */}
        <Route element={<ProtectedRoute allowedRoles={['support']} />}>
          <Route path="support" element={<React.Suspense fallback={<LoadingFallback />}><SupportLayout /></React.Suspense>}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<SupportDashboard />} />
            <Route path="tickets" element={<SupportTickets />} />
          </Route>
        </Route>

        {/* 404 Fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
      </AppDataProvider>
    </AuthProvider>
  )
}

export default App
