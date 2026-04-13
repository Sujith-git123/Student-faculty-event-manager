import { User, Event, Enrollment } from '../types';

export const MOCK_FACULTY: User[] = [
  { id: 'f1', name: 'Dr. Sarah Johnson', email: 'sarah.j@campus.edu', role: 'faculty', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
  { id: 'f2', name: 'Prof. Michael Chen', email: 'm.chen@campus.edu', role: 'faculty', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael' },
  { id: 'f3', name: 'Dr. Emily Davis', email: 'e.davis@campus.edu', role: 'faculty', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily' },
];

export const MOCK_STUDENTS: User[] = [
  { id: 's1', name: 'Alex Rivera', email: 'alex.r@student.edu', role: 'student', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
  { id: 's2', name: 'Jordan Smith', email: 'jordan.s@student.edu', role: 'student', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan' },
  { id: 's3', name: 'Casey Wilson', email: 'casey.w@student.edu', role: 'student', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Casey' },
  { id: 's4', name: 'Taylor Brown', email: 'taylor.b@student.edu', role: 'student', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Taylor' },
  { id: 's5', name: 'Riley Garcia', email: 'riley.g@student.edu', role: 'student', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Riley' },
];

export const MOCK_EVENTS: Event[] = [
  {
    id: 'e1',
    title: 'AI in Modern Medicine',
    description: 'A deep dive into how artificial intelligence is transforming healthcare and diagnostics.',
    category: 'Academic',
    date: '2026-05-15T10:00:00Z',
    venue: 'Main Auditorium',
    capacity: 50,
    deadline: '2026-05-10T23:59:59Z',
    facultyId: 'f1',
    status: 'Published',
    createdAt: '2026-04-01T08:00:00Z',
  },
  {
    id: 'e2',
    title: 'Spring Music Festival',
    description: 'Annual celebration of music featuring student bands and local artists.',
    category: 'Cultural',
    date: '2026-05-20T18:00:00Z',
    venue: 'Campus Green',
    capacity: 200,
    deadline: '2026-05-18T23:59:59Z',
    facultyId: 'f2',
    status: 'Published',
    createdAt: '2026-04-05T09:00:00Z',
  },
  {
    id: 'e3',
    title: 'Inter-College Chess Tournament',
    description: 'Strategic battle of minds. Open to all skill levels.',
    category: 'Sports',
    date: '2026-05-25T09:00:00Z',
    venue: 'Student Center, Hall B',
    capacity: 32,
    deadline: '2026-05-22T23:59:59Z',
    facultyId: 'f3',
    status: 'Published',
    createdAt: '2026-04-10T10:00:00Z',
  },
  {
    id: 'e4',
    title: 'Web Dev Bootcamp',
    description: 'Learn React and Tailwind CSS in this intensive 4-hour workshop.',
    category: 'Workshop',
    date: '2026-06-01T13:00:00Z',
    venue: 'Computer Lab 4',
    capacity: 20,
    deadline: '2026-05-28T23:59:59Z',
    facultyId: 'f1',
    status: 'Published',
    createdAt: '2026-04-12T11:00:00Z',
  },
];

export const MOCK_ENROLLMENTS: Enrollment[] = [
  { id: 'en1', eventId: 'e1', studentId: 's1', status: 'Approved', requestedAt: '2026-04-02T10:00:00Z' },
  { id: 'en2', eventId: 'e1', studentId: 's2', status: 'Pending', requestedAt: '2026-04-03T11:00:00Z' },
  { id: 'en3', eventId: 'e2', studentId: 's3', status: 'Approved', requestedAt: '2026-04-06T12:00:00Z' },
  { id: 'en4', eventId: 'e3', studentId: 's4', status: 'Rejected', requestedAt: '2026-04-11T13:00:00Z', rejectionReason: 'Incomplete profile information.' },
];
