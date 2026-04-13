import { User, UserRole } from '../types';
import { MOCK_FACULTY, MOCK_STUDENTS } from '../data/mockData';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { GraduationCap, Users, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface LandingPageProps {
  onLogin: (user: User) => void;
}

export function LandingPage({ onLogin }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full grid md:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col justify-center space-y-6"
        >
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight text-primary">EduEvents</h1>
            <p className="text-xl text-muted-foreground">
              The smart campus event management platform. Connect, learn, and grow together.
            </p>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <GraduationCap size={20} />
              </div>
              <div>
                <p className="font-medium">For Students</p>
                <p className="text-sm text-muted-foreground">Discover and enroll in exciting campus events.</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Users size={20} />
              </div>
              <div>
                <p className="font-medium">For Faculty</p>
                <p className="text-sm text-muted-foreground">Organize and manage events with ease.</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <Card className="border-2 border-primary/10 shadow-xl">
            <CardHeader>
              <CardTitle>Welcome Back</CardTitle>
              <CardDescription>Select your role to continue</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Faculty Login</h3>
                <div className="grid gap-2">
                  {MOCK_FACULTY.map(user => (
                    <Button
                      key={user.id}
                      variant="outline"
                      className="justify-between hover:border-primary hover:bg-primary/5 group"
                      onClick={() => onLogin(user)}
                    >
                      <div className="flex items-center gap-3">
                        <img src={user.avatar} alt={user.name} className="h-6 w-6 rounded-full" referrerPolicy="no-referrer" />
                        <span>{user.name}</span>
                      </div>
                      <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Student Login</h3>
                <div className="grid gap-2">
                  {MOCK_STUDENTS.map(user => (
                    <Button
                      key={user.id}
                      variant="outline"
                      className="justify-between hover:border-primary hover:bg-primary/5 group"
                      onClick={() => onLogin(user)}
                    >
                      <div className="flex items-center gap-3">
                        <img src={user.avatar} alt={user.name} className="h-6 w-6 rounded-full" referrerPolicy="no-referrer" />
                        <span>{user.name}</span>
                      </div>
                      <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
