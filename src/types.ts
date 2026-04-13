export type UserRole = 'faculty' | 'student';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export type EventCategory = 'Academic' | 'Cultural' | 'Sports' | 'Workshop' | 'Seminar';

export type EventStatus = 'Draft' | 'Published' | 'Cancelled';

export interface Event {
  id: string;
  title: string;
  description: string;
  category: EventCategory;
  date: string;
  venue: string;
  capacity: number;
  deadline: string;
  facultyId: string;
  status: EventStatus;
  createdAt: string;
}

export type EnrollmentStatus = 'Pending' | 'Approved' | 'Rejected';

export interface Enrollment {
  id: string;
  eventId: string;
  studentId: string;
  status: EnrollmentStatus;
  requestedAt: string;
  rejectionReason?: string;
}

export interface Notification {
  id: string;
  userId: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
}
