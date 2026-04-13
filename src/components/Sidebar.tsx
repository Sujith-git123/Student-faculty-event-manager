import { User } from '../types';
import { Button } from './ui/button';
import { 
  LayoutDashboard, 
  Calendar, 
  Bell, 
  LogOut, 
  Info,
  PlusCircle,
  Search,
  Users
} from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  user: User;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onLogout: () => void;
  notificationCount?: number;
}

export function Sidebar({ user, activeTab, onTabChange, onLogout, notificationCount = 0 }: SidebarProps) {
  const menuItems = user.role === 'faculty' ? [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'my-events', label: 'My Events', icon: Calendar },
    { id: 'requests', label: 'Enrollment Requests', icon: Users },
  ] : [
    { id: 'browse', label: 'Browse Events', icon: Search },
    { id: 'my-enrollments', label: 'My Enrollments', icon: Calendar },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: notificationCount },
  ];

  return (
    <div className="w-64 bg-white border-r h-screen flex flex-col sticky top-0">
      <div className="p-6 border-bottom">
        <div className="flex items-center gap-2 text-primary font-bold text-2xl">
          <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-white">E</div>
          <span>EduEvents</span>
        </div>
      </div>

      <div className="flex-1 px-4 py-4 space-y-2">
        {menuItems.map(item => (
          <Button
            key={item.id}
            variant={activeTab === item.id ? 'secondary' : 'ghost'}
            className={cn(
              "w-full justify-start gap-3 h-11",
              activeTab === item.id ? "bg-primary/10 text-primary hover:bg-primary/15" : "text-muted-foreground"
            )}
            onClick={() => onTabChange(item.id)}
          >
            <item.icon size={20} />
            <span className="flex-1 text-left">{item.label}</span>
            {item.badge !== undefined && item.badge > 0 && (
              <span className="bg-destructive text-destructive-foreground text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
          </Button>
        ))}
      </div>

      <div className="p-4 border-t space-y-4">
        <div className="bg-slate-50 rounded-xl p-4 space-y-3">
          <div className="flex items-center gap-3">
            <img src={user.avatar} alt={user.name} className="h-10 w-10 rounded-full border-2 border-white shadow-sm" referrerPolicy="no-referrer" />
            <div className="overflow-hidden">
              <p className="font-semibold text-sm truncate">{user.name}</p>
              <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
            </div>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            className="w-full justify-start gap-2 text-muted-foreground hover:text-destructive hover:bg-destructive/5 h-8"
            onClick={onLogout}
          >
            <LogOut size={14} />
            <span>Logout</span>
          </Button>
        </div>

        <div className="px-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
            <Info size={12} />
            <span>About EduEvents</span>
          </div>
          <p className="text-[10px] text-muted-foreground leading-relaxed">
            EduEvents is a smart campus platform designed to streamline event organization and student participation.
          </p>
        </div>
      </div>
    </div>
  );
}
