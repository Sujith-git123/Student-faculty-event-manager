import React from 'react';
import { User, Event, Enrollment, Notification, EventCategory } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { EventCard } from './EventCard';
import { Search, Filter, Bell, Calendar, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { format } from 'date-fns';
import { cn } from '../lib/utils';

interface StudentDashboardProps {
  user: User;
  events: Event[];
  enrollments: Enrollment[];
  notifications: Notification[];
  activeTab: string;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  categoryFilter: string;
  onCategoryChange: (c: any) => void;
  onEnroll: (id: string) => void;
  onMarkAsRead: (id: string) => void;
}

export function StudentDashboard({
  user,
  events,
  enrollments,
  notifications,
  activeTab,
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryChange,
  onEnroll,
  onMarkAsRead
}: StudentDashboardProps) {
  const categories: (EventCategory | 'All')[] = ['All', 'Academic', 'Cultural', 'Sports', 'Workshop', 'Seminar'];
  
  const myEnrollments = enrollments.filter(en => en.studentId === user.id);
  const userNotifications = notifications.filter(n => n.userId === user.id);

  const getEvent = (id: string) => events.find(e => e.id === id);

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Hello, {user.name}</h1>
          <p className="text-muted-foreground">Find interesting events and track your enrollments.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <Input 
              placeholder="Search events..." 
              className="pl-10 w-64 bg-white border-none shadow-sm"
              value={searchQuery}
              onChange={e => onSearchChange(e.target.value)}
            />
          </div>
        </div>
      </div>

      {activeTab === 'browse' && (
        <div className="space-y-6">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map(cat => (
              <Button
                key={cat}
                variant={categoryFilter === cat ? 'default' : 'outline'}
                size="sm"
                className="rounded-full px-6"
                onClick={() => onCategoryChange(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map(event => (
              <EventCard 
                key={event.id} 
                event={event} 
                enrollment={myEnrollments.find(en => en.eventId === event.id)}
                onEnroll={onEnroll}
                approvedCount={enrollments.filter(en => en.eventId === event.id && en.status === 'Approved').length}
              />
            ))}
            {events.length === 0 && (
              <div className="col-span-full py-20 text-center">
                <p className="text-muted-foreground">No events found matching your criteria.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'my-enrollments' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard 
              title="Approved" 
              value={myEnrollments.filter(en => en.status === 'Approved').length} 
              icon={CheckCircle2} 
              color="text-green-600" 
            />
            <StatCard 
              title="Pending" 
              value={myEnrollments.filter(en => en.status === 'Pending').length} 
              icon={Clock} 
              color="text-orange-600" 
            />
            <StatCard 
              title="Total" 
              value={myEnrollments.length} 
              icon={Calendar} 
              color="text-primary" 
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {myEnrollments.map(en => {
              const event = getEvent(en.eventId);
              if (!event) return null;
              return (
                <EventCard 
                  key={en.id} 
                  event={event} 
                  enrollment={en}
                  approvedCount={enrollments.filter(e => e.eventId === event.id && e.status === 'Approved').length}
                />
              );
            })}
            {myEnrollments.length === 0 && (
              <div className="col-span-full py-20 text-center border-2 border-dashed rounded-2xl">
                <p className="text-muted-foreground">You haven't enrolled in any events yet.</p>
                <Button variant="link" onClick={() => onCategoryChange('All')}>Browse Events</Button>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'notifications' && (
        <Card className="max-w-2xl mx-auto">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Notifications</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => {}}>Mark all as read</Button>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[500px] pr-4">
              <div className="space-y-4">
                {userNotifications.map(n => (
                  <div 
                    key={n.id} 
                    className={cn(
                      "p-4 rounded-xl border flex gap-4 items-start transition-colors",
                      n.read ? "bg-white" : "bg-primary/5 border-primary/20"
                    )}
                    onClick={() => onMarkAsRead(n.id)}
                  >
                    <div className={cn(
                      "p-2 rounded-full",
                      n.type === 'success' ? "bg-green-100 text-green-600" :
                      n.type === 'error' ? "bg-red-100 text-red-600" :
                      "bg-blue-100 text-blue-600"
                    )}>
                      {n.type === 'success' ? <CheckCircle2 size={18} /> : 
                       n.type === 'error' ? <XCircle size={18} /> : <Bell size={18} />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm leading-relaxed">{n.message}</p>
                      <p className="text-[10px] text-muted-foreground mt-1">
                        {format(new Date(n.createdAt), 'MMM d, h:mm a')}
                      </p>
                    </div>
                    {!n.read && <div className="h-2 w-2 rounded-full bg-primary mt-2" />}
                  </div>
                ))}
                {userNotifications.length === 0 && (
                  <div className="py-20 text-center">
                    <p className="text-muted-foreground">No notifications yet.</p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      )}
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
