import React from 'react';
import { Event, Enrollment, User } from '../types';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Calendar, MapPin, Users, Clock, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '../lib/utils';

interface EventCardProps {
  key?: React.Key;
  event: Event;
  enrollment?: Enrollment;
  onEnroll?: (eventId: string) => void;
  onCancel?: (eventId: string) => void;
  isFaculty?: boolean;
  approvedCount?: number;
}

export function EventCard({ event, enrollment, onEnroll, onCancel, isFaculty, approvedCount = 0 }: EventCardProps) {
  const categoryColors: Record<string, string> = {
    Academic: 'bg-blue-100 text-blue-700 border-blue-200',
    Cultural: 'bg-purple-100 text-purple-700 border-purple-200',
    Sports: 'bg-green-100 text-green-700 border-green-200',
    Workshop: 'bg-orange-100 text-orange-700 border-orange-200',
    Seminar: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  };

  const isFull = approvedCount >= event.capacity;
  const isDeadlinePassed = new Date(event.deadline) < new Date();

  return (
    <Card className="overflow-hidden flex flex-col h-full hover:shadow-md transition-shadow group">
      <div className={cn("h-2 w-full", categoryColors[event.category].split(' ')[0])} />
      <CardHeader className="p-5 pb-2">
        <div className="flex justify-between items-start mb-2">
          <Badge variant="outline" className={cn("font-medium", categoryColors[event.category])}>
            {event.category}
          </Badge>
          {event.status === 'Cancelled' && (
            <Badge variant="destructive">Cancelled</Badge>
          )}
        </div>
        <h3 className="text-xl font-bold line-clamp-1 group-hover:text-primary transition-colors">{event.title}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2 mt-1 h-10">{event.description}</p>
      </CardHeader>

      <CardContent className="p-5 pt-2 space-y-3 flex-1">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar size={14} className="text-primary" />
            <span>{format(new Date(event.date), 'MMM d, yyyy')}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock size={14} className="text-primary" />
            <span>{format(new Date(event.date), 'h:mm a')}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground col-span-2">
            <MapPin size={14} className="text-primary" />
            <span className="truncate">{event.venue}</span>
          </div>
        </div>

        <div className="pt-2">
          <div className="flex justify-between items-center text-xs mb-1">
            <span className="text-muted-foreground flex items-center gap-1">
              <Users size={12} />
              Capacity
            </span>
            <span className={cn("font-semibold", isFull ? "text-destructive" : "text-primary")}>
              {approvedCount} / {event.capacity} seats filled
            </span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div 
              className={cn("h-full transition-all duration-500", isFull ? "bg-destructive" : "bg-primary")}
              style={{ width: `${Math.min(100, (approvedCount / event.capacity) * 100)}%` }}
            />
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0">
        {isFaculty ? (
          <div className="w-full flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => {}}>Edit</Button>
            <Button 
              variant="ghost" 
              className="flex-1 text-destructive hover:bg-destructive/10 hover:text-destructive"
              onClick={() => onCancel?.(event.id)}
              disabled={event.status === 'Cancelled'}
            >
              Cancel
            </Button>
          </div>
        ) : (
          <div className="w-full">
            {enrollment ? (
              <div className={cn(
                "w-full flex items-center justify-center gap-2 py-2 rounded-lg border text-sm font-medium",
                enrollment.status === 'Approved' ? "bg-green-50 text-green-700 border-green-200" :
                enrollment.status === 'Rejected' ? "bg-red-50 text-red-700 border-red-200" :
                "bg-orange-50 text-orange-700 border-orange-200"
              )}>
                {enrollment.status === 'Approved' && <CheckCircle2 size={16} />}
                {enrollment.status === 'Rejected' && <XCircle size={16} />}
                {enrollment.status === 'Pending' && <AlertCircle size={16} />}
                <span>{enrollment.status}</span>
              </div>
            ) : (
              <Button 
                className="w-full" 
                disabled={isFull || isDeadlinePassed || event.status === 'Cancelled'}
                onClick={() => onEnroll?.(event.id)}
              >
                {isDeadlinePassed ? 'Registration Closed' : isFull ? 'Event Full' : 'Enroll Now'}
              </Button>
            )}
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
