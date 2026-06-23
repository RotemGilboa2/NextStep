import React from 'react';
import { Outlet } from 'react-router-dom';
import BottomNav from './BottomNav';
import useUserProgress from '@/hooks/useUserProgress';

export default function AppLayout() {
  const { user, loading } = useUserProgress();

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-3 border-primary/30 border-t-primary rounded-full animate-spin" />
          <p className="text-sm text-muted-foreground font-medium">Loading NextStep...</p>
        </div>
      </div>
    );
  }

  const isAdmin = user?.role === 'admin';

  return (
    <div className="min-h-screen bg-background pb-20">
      <Outlet />
      <BottomNav isAdmin={isAdmin} />
    </div>
  );
}