import React from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { Bell } from "lucide-react";
import { Button } from "../ui/Button";
import { Logo } from "../ui/Logo";
import { Avatar } from "../ui/Avatar";
import { cn } from "../../utils/cn";
import { useAuth } from "../../context/AuthContext";
import { useState, useEffect } from "react";
import { NotificationSidebar } from "../notification/NotificationSidebar";
import { useNotifications } from "../../hooks/useNotifications";
import { useNotificationSocket } from "../../hooks/useNotificationSocket";

export function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, currentUser } = useAuth();
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const notificationState = useNotifications();
  const { unreadCount, fetchUnreadCount } = notificationState;

  useNotificationSocket({
    setNotifications: notificationState.setNotifications,
    setUnreadCount: notificationState.setUnreadCount,
    activeTab: notificationState.activeTab
  });

  useEffect(() => {
    if (isAuthenticated) {
      fetchUnreadCount();
    }
  }, [isAuthenticated, fetchUnreadCount]);

  const navLinks = [
    { to: "/", label: "Feed" },
    { to: "/recipes", label: "Recipes" },
    { to: "/about", label: "About Us" },
  ];



  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2 cursor-pointer">
            <Logo />
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  "text-sm font-medium transition-colors cursor-pointer relative py-1",
                  location.pathname === link.to
                    ? "text-primary"
                    : "text-text-secondary hover:text-primary"
                )}
              >
                {link.label}
                {location.pathname === link.to && (
                  <span className="absolute -bottom-[1.19rem] left-0 right-0 h-0.5 bg-primary rounded-full" />
                )}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          {!isAuthenticated ? (
            <>
              <Button variant="outline" className="hidden sm:inline-flex" onClick={() => navigate('/login')}>
                Login
              </Button>
              <Button onClick={() => navigate('/register')}>Register</Button>
            </>
          ) : (
            <>
              <button 
                className="relative p-2 text-text-secondary hover:text-primary transition-colors cursor-pointer rounded-full hover:bg-gray-100"
                onClick={() => setIsSidebarOpen(true)}
              >
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-0 right-0 flex items-center justify-center min-w-[20px] h-[20px] px-1 text-[10px] font-bold text-white bg-primary rounded-full transform translate-x-1/4 -translate-y-1/4 shadow-sm">
                    {unreadCount > 99 ? '99+' : unreadCount}
                  </span>
                )}
              </button>
              
              <Link 
                to="/profile"
                className="flex items-center focus:outline-none cursor-pointer rounded-full ring-2 ring-transparent hover:ring-primary/20 transition-all"
              >
                <Avatar 
                  src={currentUser?.profileImage} 
                  alt={currentUser?.fullName || "User"} 
                  fallback={currentUser?.fullName?.charAt(0) || "U"}
                  size="sm" 
                />
              </Link>
            </>
          )}
        </div>
      </div>
      <NotificationSidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
        {...notificationState}
      />
    </header>
  );
}
