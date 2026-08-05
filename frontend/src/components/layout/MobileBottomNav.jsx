import React from 'react';
import { Home, Search, PlusSquare, Compass, Sparkles, User, Bookmark, Settings, DollarSign } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Avatar } from '../ui/Avatar';
import { cn } from '../../utils/cn';

export function MobileBottomNav() {
  const { isAuthenticated, currentUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (!isAuthenticated) return null;

  const navItems = [
    { icon: Home, path: '/', label: 'Home' },
    { icon: Compass, path: '/explore', label: 'Explore' },
    { icon: Search, path: '/search', label: 'Search' },
    { icon: PlusSquare, path: '/post-recipe', label: 'Create' },
    { icon: Bookmark, path: '/saved', label: 'Saved' },
    { icon: DollarSign, path: '/earnings', label: 'Earnings' },
    { icon: Sparkles, path: '/ask-zymio', label: 'Zymio AI' },
    { icon: Settings, path: '/settings', label: 'Settings' },
    { path: '/profile', label: 'Profile', isAvatar: true }
  ];

  return (
    <nav 
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-border px-4 pt-3 pb-3 flex items-center gap-6 overflow-x-auto no-scrollbar shadow-[0_-4px_10px_rgba(0,0,0,0.05)]"
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
    >
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;

        return (
          <Link
            key={item.path}
            to={item.path}
              className={cn(
                "flex flex-col items-center justify-center p-1 rounded-xl transition-all cursor-pointer min-w-[3rem] flex-shrink-0",
                isActive ? "text-primary" : "text-text-secondary hover:text-primary"
              )}
          >
            {item.isAvatar ? (
              <div className={cn(
                "rounded-full p-[2px] transition-all",
                isActive ? "bg-gradient-to-tr from-primary to-orange-400" : "bg-transparent"
              )}>
                <Avatar 
                  src={currentUser?.profileImage} 
                  alt={currentUser?.fullName || "User"} 
                  fallback={currentUser?.fullName?.charAt(0) || "U"}
                  className="w-7 h-7 border-2 border-white"
                />
              </div>
            ) : (
              <item.icon className={cn("w-7 h-7 transition-transform", isActive && "scale-110")} strokeWidth={isActive ? 2.5 : 2} />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
