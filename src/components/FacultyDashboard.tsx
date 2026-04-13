import React, { useState } from 'react';
import { User, Event, Enrollment } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { EventCard } from './EventCard';
import { CreateEventModal } from './CreateEventModal';
import { 
  PlusCircle, 
  TrendingUp, 
  Users, 
  Clock, 
  CheckCircle2, 
  XCircle,
  Calendar as CalendarIcon
} from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { format } from 'date-fns';
import { MOCK_STUDENTS } from '../data/mockData';
import { cn } from '../lib/utils';

interface FacultyDashboardProps {
  user: User;
  events: Event[];
  enrollments: Enrollment[];
  stats: any;
  activeTab: string;
  onCreateEvent: (data: any) => void;
  onUpdateStatus: (id: string, status: any) => void;
  onHandleEnrollment: (id: string, status: any, reason?: string) => void;
}

export function FacultyDashboard({ 
  user, 
  events, 
  enrollments, 
  stats, 
  activeTab,
  onCreateEvent,
  onUpdateStatus,
  onHandleEnrollment
}: FacultyDashboardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const facultyEvents = events.filter(e => e.facultyId === user.id);
  const pendingRequests = enrollments.filter(en => {
    const event = events.find(e => e.id === en.eventId);
    return event?.facultyId === user.id && en.status === 'Pending';
  });

  const getStudent = (id: string) => MOCK_STUDENTS.find(s => s.id === id);
  const getEvent = (id: string) => events.find(e => e.id === id);

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Welcome, {user.name}</h1>
          <p className="text-muted-foreground">Manage your events and track student participation.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="gap-2 shadow-lg shadow-primary/20">
          <PlusCircle size={18} />
          Create Event
        </Button>
      </div>

      {activeTab === 'dashboard' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard title="Total Events" value={stats.totalEvents} icon={CalendarIcon} color="text-blue-600" />
            <StatCard title="Total Enrollments" value={stats.totalEnrollments} icon={Users} color="text-purple-600" />
            <StatCard title="Pending Approvals" value={stats.pendingApprovals} icon={Clock} color="text-orange-600" />
            <StatCard title="Approved" value={stats.approvedCount} icon={CheckCircle2} color="text-green-600" />
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-2">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Recent Events</CardTitle>
                <Button variant="ghost" size="sm" className="text-primary">View All</Button>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4">
                  {facultyEvents.slice(0, 4).map(event => (
                    <EventCard 
                      key={event.id} 
                      event={event} 
                      isFaculty 
                      onCancel={id => onUpdateStatus(id, 'Cancelled')}
                      approvedCount={enrollments.filter(en => en.eventId === event.id && en.status === 'Approved').length}
                    />
                  ))}
                  {facultyEvents.length === 0 && (
                    <div className="col-span-2 py-12 text-center border-2 border-dashed rounded-xl">
                      <p className="text-muted-foreground">No events created yet.</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Pending Requests</CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[400px] pr-4">
                  <div className="space-y-4">
                    {pendingRequests.map(request => {
                      const student = getStudent(request.studentId);
                      const event = getEvent(request.eventId);
                      return (
                        <div key={request.id} className="p-4 rounded-xl border bg-slate-50/50 space-y-3">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={student?.avatar} />
                              <AvatarFallback>{student?.name[0]}</AvatarFallback>
                            </Avatar>
                            <div className="overflow-hidden">
                              <p className="text-sm font-semibold truncate">{student?.name}</p>
                              <p className="text-xs text-muted-foreground truncate">{event?.title}</p>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button 
                              size="sm" 
                              className="flex-1 h-8" 
                              onClick={() => onHandleEnrollment(request.id, 'Approved')}
                            >
                              Approve
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="flex-1 h-8 text-destructive hover:bg-destructive/5"
                              onClick={() => onHandleEnrollment(request.id, 'Rejected')}
                            >
                              Reject
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                    {pendingRequests.length === 0 && (
                      <div className="py-12 text-center">
                        <p className="text-sm text-muted-foreground">No pending requests.</p>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'my-events' && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {facultyEvents.map(event => (
            <EventCard 
              key={event.id} 
              event={event} 
              isFaculty 
              onCancel={id => onUpdateStatus(id, 'Cancelled')}
              approvedCount={enrollments.filter(en => en.eventId === event.id && en.status === 'Approved').length}
            />
          ))}
        </div>
      )}

      {activeTab === 'requests' && (
        <Card>
          <CardHeader>
            <CardTitle>All Enrollment Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {enrollments.filter(en => facultyEvents.some(e => e.id === en.eventId)).map(request => {
                const student = getStudent(request.studentId);
                const event = getEvent(request.eventId);
                return (
                  <div key={request.id} className="flex items-center justify-between p-4 border rounded-xl">
                    <div className="flex items-center gap-4">
                      <Avatar>
                        <AvatarImage src={student?.avatar} />
                        <AvatarFallback>{student?.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{student?.name}</p>
                        <p className="text-sm text-muted-foreground">Enrolled in: {event?.title}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant={
                        request.status === 'Approved' ? 'success' : 
                        request.status === 'Rejected' ? 'destructive' : 'secondary'
                      }>
                        {request.status}
                      </Badge>
                      {request.status === 'Pending' && (
                        <div className="flex gap-2">
                          <Button size="sm" onClick={() => onHandleEnrollment(request.id, 'Approved')}>Approve</Button>
                          <Button size="sm" variant="outline" onClick={() => onHandleEnrollment(request.id, 'Rejected')}>Reject</Button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      <CreateEventModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onCreate={onCreateEvent} 
      />
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color }: any) {
  return (
    <Card className="border-none shadow-sm bg-white">
      <CardContent className="p-6 flex items-center gap-4">
        <div className={cn("p-3 rounded-xl bg-slate-50", color)}>
          <Icon size={24} />
        </div>
        <div>
          <p className="text-sm text-muted-foreground font-medium">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}
