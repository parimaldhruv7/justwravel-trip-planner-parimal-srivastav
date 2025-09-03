'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Plane, Plus, List, LogOut, User } from 'lucide-react';

export function Navbar() {
  const router = useRouter();
  const { toast } = useToast();
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    const email = localStorage.getItem('userEmail');
    setUserEmail(email);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    
    toast({
      title: 'Logged Out',
      description: 'You have been successfully logged out.',
    });
    
    router.push('/');
  };

  return (
    <nav className="border-b border-white/20 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="flex items-center space-x-2">
            <Plane className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">Trip Planner</h1>
          </Link>
          
          <div className="flex items-center space-x-4">
            {userEmail ? (
              <>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <User className="w-4 h-4" />
                  <span>{userEmail}</span>
                </div>
                <Button asChild variant="ghost">
                  <Link href="/dashboard">
                    <List className="w-4 h-4 mr-2" />
                    Dashboard
                  </Link>
                </Button>
                <Button asChild variant="ghost">
                  <Link href="/submit">
                    <Plus className="w-4 h-4 mr-2" />
                    New Trip
                  </Link>
                </Button>
                <Button onClick={handleLogout} variant="outline" size="sm">
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </>
            ) : (
              <Button asChild>
                <Link href="/login">
                  <User className="w-4 h-4 mr-2" />
                  Login
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}