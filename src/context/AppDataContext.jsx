import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

const STORAGE_KEY = 'lms_app_data';

const defaultData = {
  departments: [
    { id: 1, name: 'Computer Science & Engineering', code: 'CSE', head: 'Dr. Rajesh Verma', students: 420, courses: 18, status: 'active' },
    { id: 2, name: 'Information Technology', code: 'IT', head: 'Dr. Priya Sharma', students: 380, courses: 15, status: 'active' },
    { id: 3, name: 'Electronics & Communication', code: 'ECE', head: 'Prof. Amit Kumar', students: 350, courses: 16, status: 'active' },
    { id: 4, name: 'Mechanical Engineering', code: 'ME', head: 'Dr. Suresh Patel', students: 290, courses: 14, status: 'active' },
    { id: 5, name: 'Civil Engineering', code: 'CE', head: 'Prof. Anitha Reddy', students: 265, courses: 12, status: 'active' },
    { id: 6, name: 'Electrical & Electronics', code: 'EEE', head: 'Dr. Karthik Iyer', students: 310, courses: 13, status: 'active' },
    { id: 7, name: 'Business Administration', code: 'MBA', head: 'Dr. Meera Krishnan', students: 180, courses: 10, status: 'active' },
    { id: 8, name: 'Mathematics', code: 'MATH', head: 'Prof. Venkat Rao', students: 95, courses: 8, status: 'active' },
  ],
  users: [
    { id: 1, name: 'Rahul Kumar', email: 'rahul.kumar@institute.edu', role: 'student', department: 'CSE', status: 'active', lastActive: new Date().toISOString().slice(0, 10), studentId: 'ST2024001' },
    { id: 2, name: 'Dr. Sarah Johnson', email: 'sarah.j@institute.edu', role: 'trainer', department: 'CSE', status: 'active', lastActive: new Date().toISOString().slice(0, 10) },
    { id: 3, name: 'Priya Sharma', email: 'priya.s@institute.edu', role: 'trainer', department: 'IT', status: 'active', lastActive: new Date().toISOString().slice(0, 10) },
    { id: 4, name: 'Amit Verma', email: 'amit.v@institute.edu', role: 'institute_admin', department: '—', status: 'active', lastActive: new Date().toISOString().slice(0, 10) },
    { id: 5, name: 'Kavitha Reddy', email: 'kavitha.r@institute.edu', role: 'student', department: 'ECE', status: 'active', lastActive: new Date().toISOString().slice(0, 10) },
    { id: 6, name: 'Prof. Rajesh Nair', email: 'rajesh.n@institute.edu', role: 'trainer', department: 'ME', status: 'active', lastActive: new Date().toISOString().slice(0, 10) },
    { id: 7, name: 'Support Team', email: 'support@institute.edu', role: 'support', department: '—', status: 'active', lastActive: new Date().toISOString().slice(0, 10) },
    { id: 8, name: 'Anil Kumar', email: 'anil.k@institute.edu', role: 'student', department: 'CSE', status: 'inactive', lastActive: new Date().toISOString().slice(0, 10) },
  ],
  courses: [
    { id: 1, title: 'Web Development Fundamentals', code: 'CSE301', department: 'CSE', instructor: 'Dr. Sarah Johnson', enrolled: 85, duration: '12 weeks', status: 'active' },
    { id: 2, title: 'Data Structures & Algorithms', code: 'CSE201', department: 'CSE', instructor: 'Prof. Amit Kumar', enrolled: 120, duration: '14 weeks', status: 'active' },
    { id: 3, title: 'Database Management Systems', code: 'IT302', department: 'IT', instructor: 'Dr. Priya Sharma', enrolled: 92, duration: '10 weeks', status: 'active' },
    { id: 4, title: 'Digital Marketing Essentials', code: 'MBA401', department: 'MBA', instructor: 'Dr. Meera Krishnan', enrolled: 65, duration: '8 weeks', status: 'active' },
    { id: 5, title: 'Machine Learning Basics', code: 'CSE501', department: 'CSE', instructor: 'Dr. Rajesh Verma', enrolled: 78, duration: '16 weeks', status: 'active' },
    { id: 6, title: 'Network Security', code: 'IT402', department: 'IT', instructor: 'Prof. Venkat Rao', enrolled: 54, duration: '10 weeks', status: 'active' },
    { id: 7, title: 'Engineering Mathematics III', code: 'MATH301', department: 'MATH', instructor: 'Prof. Anitha Reddy', enrolled: 210, duration: '12 weeks', status: 'active' },
    { id: 8, title: 'Software Engineering', code: 'CSE401', department: 'CSE', instructor: 'Dr. Sarah Johnson', enrolled: 88, duration: '14 weeks', status: 'draft' },
  ],
  colleges: [
    { id: 1, name: 'Smart LMS Institute - Main', code: 'SLMS-M', city: 'Chennai', state: 'Tamil Nadu', students: 3240, trainers: 85, status: 'active' },
    { id: 2, name: 'Smart LMS - North Campus', code: 'SLMS-N', city: 'Bangalore', state: 'Karnataka', students: 2100, trainers: 52, status: 'active' },
    { id: 3, name: 'Smart LMS - South Campus', code: 'SLMS-S', city: 'Hyderabad', state: 'Telangana', students: 1890, trainers: 48, status: 'active' },
    { id: 4, name: 'Tech Institute Pune', code: 'TIP', city: 'Pune', state: 'Maharashtra', students: 1560, trainers: 42, status: 'active' },
    { id: 5, name: 'EduPro Delhi', code: 'EPD', city: 'New Delhi', state: 'Delhi', students: 2780, trainers: 68, status: 'active' },
    { id: 6, name: 'Learning Hub Kochi', code: 'LHK', city: 'Kochi', state: 'Kerala', students: 920, trainers: 28, status: 'active' },
    { id: 7, name: 'Knowledge Park Ahmedabad', code: 'KPA', city: 'Ahmedabad', state: 'Gujarat', students: 1340, trainers: 35, status: 'active' },
    { id: 8, name: 'Future Skills Kolkata', code: 'FSK', city: 'Kolkata', state: 'West Bengal', students: 1100, trainers: 30, status: 'pending' },
  ],
  trainers: [
    { id: 1, name: 'Dr. Sarah Johnson', email: 'sarah.j@slms.edu', college: 'SLMS-Main', subjects: ['Web Dev', 'Algorithms'], students: 120, status: 'active' },
    { id: 2, name: 'Prof. Amit Kumar', email: 'amit.k@slms.edu', college: 'SLMS-Main', subjects: ['DSA', 'DBMS'], students: 95, status: 'active' },
    { id: 3, name: 'Dr. Priya Sharma', email: 'priya.s@slms.edu', college: 'SLMS-North', subjects: ['IT', 'Networking'], students: 88, status: 'active' },
    { id: 4, name: 'Prof. Rajesh Nair', email: 'rajesh.n@slms.edu', college: 'SLMS-South', subjects: ['ME', 'CAD'], students: 72, status: 'active' },
    { id: 5, name: 'Dr. Meera Krishnan', email: 'meera.k@tip.edu', college: 'Tech Institute Pune', subjects: ['MBA', 'Marketing'], students: 65, status: 'active' },
    { id: 6, name: 'Prof. Venkat Rao', email: 'venkat.r@epd.edu', college: 'EduPro Delhi', subjects: ['Math', 'Stats'], students: 210, status: 'active' },
    { id: 7, name: 'Dr. Anitha Reddy', email: 'anitha.r@lhk.edu', college: 'Learning Hub Kochi', subjects: ['Civil', 'Structural'], students: 45, status: 'inactive' },
  ],
  students: [
    { id: 1, name: 'Rahul Kumar', email: 'rahul.k@slms.edu', college: 'SLMS-Main', program: 'B.Tech CSE', enrolled: 5, status: 'active' },
    { id: 2, name: 'Kavitha Reddy', email: 'kavitha.r@slms.edu', college: 'SLMS-Main', program: 'B.Tech ECE', enrolled: 4, status: 'active' },
    { id: 3, name: 'Arun Singh', email: 'arun.s@slms.edu', college: 'SLMS-North', program: 'B.Tech IT', enrolled: 6, status: 'active' },
    { id: 4, name: 'Divya Nair', email: 'divya.n@tip.edu', college: 'Tech Institute Pune', program: 'MBA', enrolled: 3, status: 'active' },
    { id: 5, name: 'Vikram Patel', email: 'vikram.p@epd.edu', college: 'EduPro Delhi', program: 'B.Tech ME', enrolled: 4, status: 'active' },
    { id: 6, name: 'Anil Kumar', email: 'anil.k@slms.edu', college: 'SLMS-Main', program: 'B.Tech CSE', enrolled: 2, status: 'inactive' },
    { id: 7, name: 'Sneha Sharma', email: 'sneha.s@lhk.edu', college: 'Learning Hub Kochi', program: 'B.Com', enrolled: 5, status: 'active' },
  ],
  programs: [
    { id: 1, name: 'B.Tech Computer Science', code: 'BTECH-CSE', college: 'SLMS-Main', duration: '4 years', enrolled: 420, status: 'active' },
    { id: 2, name: 'B.Tech Information Technology', code: 'BTECH-IT', college: 'SLMS-Main', duration: '4 years', enrolled: 380, status: 'active' },
    { id: 3, name: 'MBA - General', code: 'MBA-GEN', college: 'Tech Institute Pune', duration: '2 years', enrolled: 180, status: 'active' },
    { id: 4, name: 'B.Tech Mechanical', code: 'BTECH-ME', college: 'SLMS-North', duration: '4 years', enrolled: 290, status: 'active' },
    { id: 5, name: 'B.Tech ECE', code: 'BTECH-ECE', college: 'SLMS-South', duration: '4 years', enrolled: 350, status: 'active' },
    { id: 6, name: 'Diploma in Digital Marketing', code: 'DIP-DM', college: 'EduPro Delhi', duration: '1 year', enrolled: 95, status: 'active' },
    { id: 7, name: 'M.Tech Data Science', code: 'MTECH-DS', college: 'SLMS-Main', duration: '2 years', enrolled: 45, status: 'active' },
    { id: 8, name: 'B.Com', code: 'BCOM', college: 'Learning Hub Kochi', duration: '3 years', enrolled: 120, status: 'active' },
  ],
  supportTickets: [
    { id: 1, subject: 'Cannot access course materials', description: 'Getting 404 when opening CSE301 lessons.', status: 'open', priority: 'high', createdAt: new Date(Date.now() - 86400000).toISOString(), userId: '1', userEmail: 'rahul.kumar@institute.edu', userName: 'Rahul Kumar', replies: [{ id: 1, from: 'support', text: 'We are checking the link. Please try again in 10 mins.', createdAt: new Date(Date.now() - 43200000).toISOString() }] },
    { id: 2, subject: 'Certificate download issue', description: 'Digital Marketing certificate download fails.', status: 'resolved', priority: 'medium', createdAt: new Date(Date.now() - 172800000).toISOString(), userId: '1', userEmail: 'rahul.kumar@institute.edu', userName: 'Rahul Kumar', replies: [] },
    { id: 3, subject: 'Password reset not working', description: 'Reset link in email expires immediately.', status: 'open', priority: 'high', createdAt: new Date(Date.now() - 3600000).toISOString(), userId: '5', userEmail: 'kavitha.r@institute.edu', userName: 'Kavitha Reddy', replies: [] },
  ],
  announcements: [
    { id: 1, title: 'New Course Material Added', message: 'Web Development course has new video lectures for Module 3.', time: new Date(Date.now() - 7200000).toISOString(), priority: 'info' },
    { id: 2, title: 'Upcoming Holiday Notice', message: 'College will be closed on Feb 15th for Republic Day.', time: new Date(Date.now() - 86400000).toISOString(), priority: 'warning' },
    { id: 3, title: 'Certificate Available', message: 'Your Digital Marketing certificate is ready for download.', time: new Date(Date.now() - 172800000).toISOString(), priority: 'success' },
  ],
  notifications: [
    { id: 1, type: 'success', title: 'Certificate ready', message: 'Your Digital Marketing certificate is ready for download.', time: new Date(Date.now() - 3600000).toISOString(), read: false, userId: '1', readBy: [] },
    { id: 2, type: 'info', title: 'New material added', message: 'Web Development course has new video lectures for Module 3.', time: new Date(Date.now() - 7200000).toISOString(), read: true, userId: '1', readBy: [] },
    { id: 3, type: 'warning', title: 'Upcoming deadline', message: 'Assignment: Marketing Strategy is due in 2 days.', time: new Date(Date.now() - 86400000).toISOString(), read: false, userId: '1', readBy: [] },
    { id: 4, type: 'default', title: 'Announcement', message: 'College will be closed on Feb 15th for Republic Day.', time: new Date(Date.now() - 172800000).toISOString(), targetAudience: 'all', readBy: [] },
  ],
  instituteSettings: { name: 'Smart LMS Institute', supportEmail: 'support@institute.edu', notifyEnrollment: true, notifyCompletion: true },
};

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...defaultData, ...parsed };
    }
  } catch (e) {
    console.warn('Failed to load app data:', e);
  }
  return defaultData;
}

function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn('Failed to save app data:', e);
  }
}

const AppDataContext = createContext(null);

export function AppDataProvider({ children }) {
  const [data, setData] = useState(loadData);

  useEffect(() => {
    saveData(data);
  }, [data]);

  const update = useCallback((key, updater) => {
    setData((prev) => ({ ...prev, [key]: updater(prev[key] || []) }));
  }, []);

  const addDepartment = useCallback((item) => {
    const id = Math.max(0, ...data.departments.map((d) => d.id)) + 1;
    update('departments', (arr) => [...arr, { ...item, id, status: item.status || 'active' }]);
    return id;
  }, [data.departments, update]);

  const updateDepartment = useCallback((id, updates) => {
    update('departments', (arr) => arr.map((d) => (d.id === id ? { ...d, ...updates } : d)));
  }, [update]);

  const deleteDepartment = useCallback((id) => {
    update('departments', (arr) => arr.filter((d) => d.id !== id));
  }, [update]);

  const addUser = useCallback((item) => {
    const id = Math.max(0, ...data.users.map((u) => u.id)) + 1;
    update('users', (arr) => [...arr, { ...item, id, status: item.status || 'active', lastActive: new Date().toISOString().slice(0, 10) }]);
    return id;
  }, [data.users, update]);

  const updateUser = useCallback((id, updates) => {
    update('users', (arr) => arr.map((u) => (u.id === id ? { ...u, ...updates } : u)));
  }, [update]);

  const deleteUser = useCallback((id) => {
    update('users', (arr) => arr.filter((u) => u.id !== id));
  }, [update]);

  const addCourse = useCallback((item) => {
    const id = Math.max(0, ...data.courses.map((c) => c.id)) + 1;
    update('courses', (arr) => [...arr, { ...item, id, status: item.status || 'active', enrolled: item.enrolled || 0 }]);
    return id;
  }, [data.courses, update]);

  const updateCourse = useCallback((id, updates) => {
    update('courses', (arr) => arr.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  }, [update]);

  const deleteCourse = useCallback((id) => {
    update('courses', (arr) => arr.filter((c) => c.id !== id));
  }, [update]);

  const addCollege = useCallback((item) => {
    const id = Math.max(0, ...data.colleges.map((c) => c.id)) + 1;
    update('colleges', (arr) => [...arr, { ...item, id, status: item.status || 'active' }]);
    return id;
  }, [data.colleges, update]);

  const updateCollege = useCallback((id, updates) => {
    update('colleges', (arr) => arr.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  }, [update]);

  const deleteCollege = useCallback((id) => {
    update('colleges', (arr) => arr.filter((c) => c.id !== id));
  }, [update]);

  const addTrainer = useCallback((item) => {
    const id = Math.max(0, ...data.trainers.map((t) => t.id)) + 1;
    update('trainers', (arr) => [...arr, { ...item, id, status: item.status || 'active' }]);
    return id;
  }, [data.trainers, update]);

  const updateTrainer = useCallback((id, updates) => {
    update('trainers', (arr) => arr.map((t) => (t.id === id ? { ...t, ...updates } : t)));
  }, [update]);

  const addStudent = useCallback((item) => {
    const id = Math.max(0, ...data.students.map((s) => s.id)) + 1;
    update('students', (arr) => [...arr, { ...item, id, status: item.status || 'active' }]);
    return id;
  }, [data.students, update]);

  const updateStudent = useCallback((id, updates) => {
    update('students', (arr) => arr.map((s) => (s.id === id ? { ...s, ...updates } : s)));
  }, [update]);

  const addProgram = useCallback((item) => {
    const id = Math.max(0, ...data.programs.map((p) => p.id)) + 1;
    update('programs', (arr) => [...arr, { ...item, id, status: item.status || 'active', enrolled: item.enrolled || 0 }]);
    return id;
  }, [data.programs, update]);

  const updateProgram = useCallback((id, updates) => {
    update('programs', (arr) => arr.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  }, [update]);

  const addSupportTicket = useCallback((item) => {
    const id = Math.max(0, ...(data.supportTickets || []).map((t) => t.id)) + 1;
    const ticket = {
      id,
      subject: item.subject,
      description: item.description,
      status: 'open',
      priority: item.priority || 'medium',
      createdAt: new Date().toISOString(),
      userId: item.userId,
      userEmail: item.userEmail,
      userName: item.userName,
      replies: [],
    };
    update('supportTickets', (arr) => [...(arr || []), ticket]);
    return id;
  }, [data.supportTickets, update]);

  const updateSupportTicket = useCallback((id, updates) => {
    update('supportTickets', (arr) => (arr || []).map((t) => (t.id === id ? { ...t, ...updates } : t)));
  }, [update]);

  const addTicketReply = useCallback((ticketId, reply) => {
    const newReply = { id: Date.now(), from: reply.from || 'support', text: reply.text, createdAt: new Date().toISOString() };
    update('supportTickets', (arr) =>
      (arr || []).map((t) => (t.id === ticketId ? { ...t, replies: [...(t.replies || []), newReply] } : t))
    );
  }, [update]);

  const addAnnouncement = useCallback((item) => {
    const id = Math.max(0, ...(data.announcements || []).map((a) => a.id)) + 1;
    update('announcements', (arr) => [...(arr || []), { ...item, id, time: new Date().toISOString() }]);
    return id;
  }, [data.announcements, update]);

  const addNotification = useCallback((item) => {
    const id = Math.max(0, ...(data.notifications || []).map((n) => n.id)) + 1;
    const notification = {
      ...item,
      id,
      time: new Date().toISOString(),
      read: false,
      readBy: item.readBy || [],
      targetAudience: item.targetAudience || 'all',
      targetDepartment: item.targetDepartment || null,
    };
    update('notifications', (arr) => [...(arr || []), notification]);
    return id;
  }, [data.notifications, update]);

  const markNotificationRead = useCallback((id, userId) => {
    if (!userId) {
      update('notifications', (arr) => (arr || []).map((n) => (n.id === id ? { ...n, read: true } : n)));
      return;
    }
    update('notifications', (arr) =>
      (arr || []).map((n) => {
        if (n.id !== id) return n;
        const readBy = n.readBy || [];
        if (readBy.includes(userId)) return n;
        return { ...n, readBy: [...readBy, userId], read: n.userId === String(userId) ? true : n.read };
      })
    );
  }, [update]);

  const markAllNotificationsRead = useCallback((userId) => {
    if (!userId) return;
    update('notifications', (arr) =>
      (arr || []).map((n) => {
        const readBy = n.readBy || [];
        if (readBy.includes(userId)) return n;
        return { ...n, readBy: [...readBy, userId], read: n.userId === String(userId) ? true : n.read };
      })
    );
  }, [update]);

  const updateInstituteSettings = useCallback((settings) => {
    setData((prev) => ({ ...prev, instituteSettings: { ...prev.instituteSettings, ...settings } }));
  }, []);

  const value = {
    data,
    departments: data.departments,
    users: data.users,
    courses: data.courses,
    colleges: data.colleges,
    trainers: data.trainers,
    students: data.students,
    programs: data.programs,
    supportTickets: data.supportTickets || [],
    announcements: data.announcements || [],
    notifications: data.notifications || [],
    instituteSettings: data.instituteSettings || defaultData.instituteSettings,
    addDepartment,
    updateDepartment,
    deleteDepartment,
    addUser,
    updateUser,
    deleteUser,
    addCourse,
    updateCourse,
    deleteCourse,
    addCollege,
    updateCollege,
    deleteCollege,
    addTrainer,
    updateTrainer,
    addStudent,
    updateStudent,
    addProgram,
    updateProgram,
    addSupportTicket,
    updateSupportTicket,
    addTicketReply,
    addAnnouncement,
    addNotification,
    markNotificationRead,
    markAllNotificationsRead,
    updateInstituteSettings,
  };

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData must be used within AppDataProvider');
  return ctx;
}

/** Notifications: visible to user when targetAudience is all/students/department (with match) or userId matches */
export function isNotificationVisibleToUser(notification, user) {
  if (!user) return false;
  const uid = String(user.id || user.userId || '');
  if (notification.userId && notification.userId === uid) return true;
  if (notification.targetAudience === 'all') return true;
  if (notification.targetAudience === 'students' && (user.role === 'student' || user.role === 'Student')) return true;
  if (notification.targetAudience === 'department' && notification.targetDepartment && user.department === notification.targetDepartment) return true;
  return false;
}

export function isNotificationUnreadForUser(notification, userId) {
  const uid = String(userId || '');
  if (notification.userId && notification.userId === uid) return notification.read === false;
  const readBy = notification.readBy || [];
  return !readBy.includes(uid);
}

export function getNotificationsForUser(notifications, user) {
  if (!notifications || !user) return [];
  return notifications
    .filter((n) => isNotificationVisibleToUser(n, user))
    .sort((a, b) => new Date(b.time) - new Date(a.time));
}

export function getUnreadNotificationCount(notifications, user) {
  if (!notifications || !user) return 0;
  const uid = String(user.id || user.userId || '');
  return notifications.filter(
    (n) => isNotificationVisibleToUser(n, user) && isNotificationUnreadForUser(n, uid)
  ).length;
}
