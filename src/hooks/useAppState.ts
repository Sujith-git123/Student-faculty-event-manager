import { useState, useEffect, useMemo } from 'react';
import { User, Event, Enrollment, Notification, UserRole, EventCategory, EventStatus } from '../types';
import { MOCK_FACULTY, MOCK_STUDENTS, MOCK_EVENTS, MOCK_ENROLLMENTS } from '../data/mockData';
import { toast } from 'sonner';

export function useAppState() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [events, setEvents] = useState<Event[]>(MOCK_EVENTS);
  const [enrollments, setEnrollments] = useState<Enrollment[]>(MOCK_ENROLLMENTS);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<EventCategory | 'All'>('All');

  // Login/Logout
  const login = (user: User) => {
    setCurrentUser(user);
    toast.success(`Welcome back, ${user.name}!`);
  };

  const logout = () => {
    setCurrentUser(null);
    toast.info('Logged out successfully');
  };

  // Event Management (Faculty)
  const createEvent = (eventData: Omit<Event, 'id' | 'facultyId' | 'createdAt' | 'status'>) => {
    if (!currentUser || currentUser.role !== 'faculty') return;
    
    const newEvent: Event = {
      ...eventData,
      id: `e${Date.now()}`,
      facultyId: currentUser.id,
      status: 'Published',
      createdAt: new Date().toISOString(),
    };
    
    setEvents(prev => [newEvent, ...prev]);
    toast.success('Event created successfully!');
  };

  const updateEventStatus = (eventId: string, status: EventStatus) => {
    setEvents(prev => prev.map(e => e.id === eventId ? { ...e, status } : e));
    toast.info(`Event status updated to ${status}`);
  };

  // Enrollment Management
  const enrollInEvent = (eventId: string) => {
    if (!currentUser || currentUser.role !== 'student') return;
    
    // Check if already enrolled
    const existing = enrollments.find(en => en.eventId === eventId && en.studentId === currentUser.id);
    if (existing) {
      toast.error('You are already enrolled in this event');
      return;
    }

    const event = events.find(e => e.id === eventId);
    if (!event) return;

    // Check capacity
    const currentEnrollments = enrollments.filter(en => en.eventId === eventId && en.status === 'Approved').length;
    if (currentEnrollments >= event.capacity) {
      toast.error('This event is already full');
      return;
    }

    const newEnrollment: Enrollment = {
      id: `en${Date.now()}`,
      eventId,
      studentId: currentUser.id,
      status: 'Pending',
      requestedAt: new Date().toISOString(),
    };

    setEnrollments(prev => [...prev, newEnrollment]);
    toast.success('Enrollment request sent!');
  };

  const handleEnrollmentRequest = (enrollmentId: string, status: 'Approved' | 'Rejected', reason?: string) => {
    setEnrollments(prev => prev.map(en => 
      en.id === enrollmentId ? { ...en, status, rejectionReason: reason } : en
    ));

    // Add notification for student
    const enrollment = enrollments.find(en => en.id === enrollmentId);
    const event = events.find(e => e.id === enrollment?.eventId);
    
    if (enrollment && event) {
      const newNotification: Notification = {
        id: `n${Date.now()}`,
        userId: enrollment.studentId,
        message: `Your enrollment for "${event.title}" has been ${status.toLowerCase()}.${reason ? ` Reason: ${reason}` : ''}`,
        type: status === 'Approved' ? 'success' : 'error',
        read: false,
        createdAt: new Date().toISOString(),
      };
      setNotifications(prev => [newNotification, ...prev]);
    }

    toast.info(`Enrollment ${status.toLowerCase()}`);
  };

  // Filtering
  const filteredEvents = useMemo(() => {
    return events.filter(event => {
      const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           event.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = categoryFilter === 'All' || event.category === categoryFilter;
      return matchesSearch && matchesCategory && event.status !== 'Cancelled';
    });
  }, [events, searchQuery, categoryFilter]);

  // Analytics (Faculty)
  const getFacultyStats = (facultyId: string) => {
    const facultyEvents = events.filter(e => e.facultyId === facultyId);
    const facultyEventIds = facultyEvents.map(e => e.id);
    const facultyEnrollments = enrollments.filter(en => facultyEventIds.includes(en.eventId));

    return {
      totalEvents: facultyEvents.length,
      totalEnrollments: facultyEnrollments.length,
      pendingApprovals: facultyEnrollments.filter(en => en.status === 'Pending').length,
      approvedCount: facultyEnrollments.filter(en => en.status === 'Approved').length,
      rejectedCount: facultyEnrollments.filter(en => en.status === 'Rejected').length,
    };
  };

  return {
    currentUser,
    events,
    enrollments,
    notifications,
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    filteredEvents,
    login,
    logout,
    createEvent,
    updateEventStatus,
    enrollInEvent,
    handleEnrollmentRequest,
    getFacultyStats,
    setNotifications,
  };
}
