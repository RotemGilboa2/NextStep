import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Map, Calendar, MessageCircle, User, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const navItems = [
  { path: '/', icon: Map, label: 'Map' },
  { path: '/calendar', icon: Calendar, label: 'Events' },
  { path: '/mentor', icon: MessageCircle, label: 'Chat' },
  { path: '/profile', icon: User, label: 'Profile' },
];

const adminItem = { path: '/admin', icon: Shield, label: 'Admin' };

export default function BottomNav({ isAdmin }) {
  const location = useLocation();
  const items = isAdmin ? [...navItems, adminItem] : navItems;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/85 backdrop-blur-xl border-t border-border">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto px-2">
        {items.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className="relative flex flex-col items-center justify-center flex-1 py-1 group"
            >
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -top-[1px] w-8 h-0.5 bg-primary rounded-full"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <motion.div
                whileTap={{ scale: 0.82 }}
                className={`flex flex-col items-center gap-0.5 transition-colors ${
                  isActive ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-[10px] font-medium">{item.label}</span>
              </motion.div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}