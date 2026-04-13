import { useState } from 'react';
import { useAppState } from './hooks/useAppState';
import { LandingPage } from './components/LandingPage';
import { Sidebar } from './components/Sidebar';
import { FacultyDashboard } from './components/FacultyDashboard';
import { StudentDashboard } from './components/StudentDashboard';
import { Toaster } from './components/ui/sonner';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const {
    currentUser,
    notifications,
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    filteredEvents,
    enrollments,
    login,
    logout,
    createEvent,
    updateEventStatus,
    enrollInEvent,
    handleEnrollmentRequest,
    getFacultyStats,
    setNotifications,
  } = useAppState();

  const [activeTab, setActiveTab] = useState(currentUser?.role === 'faculty' ? 'dashboard' : 'browse');

  const handleLogin = (user: any) => {
    login(user);
    setActiveTab(user.role === 'faculty' ? 'dashboard' : 'browse');
  };

  const unreadNotifications = notifications.filter(n => n.userId === currentUser?.id && !n.read).length;

  if (!currentUser) {
    return (
      <>
        <LandingPage onLogin={handleLogin} />
        <Toaster position="top-center" />
      </>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar 
        user={currentUser} 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        onLogout={logout}
        notificationCount={unreadNotifications}
      />
      
      <main className="flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {currentUser.role === 'faculty' ? (
              <FacultyDashboard 
                user={currentUser}
                events={filteredEvents}
                enrollments={enrollments}
                stats={getFacultyStats(currentUser.id)}
                activeTab={activeTab}
                onCreateEvent={createEvent}
                onUpdateStatus={updateEventStatus}
                onHandleEnrollment={handleEnrollmentRequest}
              />
            ) : (
              <StudentDashboard 
                user={currentUser}
                events={filteredEvents}
                enrollments={enrollments}
                notifications={notifications}
                activeTab={activeTab}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                categoryFilter={categoryFilter}
                onCategoryChange={setCategoryFilter}
                onEnroll={enrollInEvent}
                onMarkAsRead={(id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
      <Toaster position="top-right" />
    </div>
  );
}
