import React from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { Bell, Menu, X } from "lucide-react";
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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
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
    ...(isAuthenticated ? [
      { to: "/meal-planner", label: "Meal Planner" },
      { to: "/grocery-list", label: "Grocery List" }
    ] : []),
    { to: "/about", label: "About Us" },
  ];



  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 relative">
        {/* Mobile Hamburger */}
        <div className="flex md:hidden items-center">
          <button 
            className="p-2 -ml-2 text-text-secondary hover:text-primary transition-colors rounded-full hover:bg-gray-100 cursor-pointer"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>

        {/* Logo and Desktop Nav */}
        <div className="flex items-center gap-8 md:flex-none absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0">
          <Link to="/" className="flex items-center gap-2 cursor-pointer">
            <Logo className="scale-90 md:scale-100 origin-center transition-transform" />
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

        <div className="flex items-center gap-4 ml-auto md:ml-0">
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
      </header>

      {/* Mobile Menu Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm md:hidden animate-in fade-in duration-200"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      
      {/* Mobile Menu Sidebar Drawer */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-[110] w-3/4 max-w-sm bg-surface border-r border-border shadow-2xl md:hidden transition-transform duration-300 ease-in-out flex flex-col",
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex items-center justify-end p-4 border-b border-border">
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-2 rounded-full hover:bg-gray-100 text-text-secondary transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <div className="flex flex-col py-4 overflow-y-auto">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setIsMobileMenuOpen(false)}
              className={cn(
                "px-6 py-4 text-base font-medium transition-colors flex items-center gap-4",
                location.pathname === link.to
                  ? "text-primary bg-primary/5 border-r-4 border-primary"
                  : "text-text-secondary hover:text-primary hover:bg-gray-50"
              )}
            >
              {link.label}
            </Link>
          ))}
          
          {!isAuthenticated && (
            <div className="mt-8 px-6 flex flex-col gap-3">
              <Button variant="outline" className="w-full justify-center" onClick={() => { setIsMobileMenuOpen(false); navigate('/login'); }}>
                Login
              </Button>
              <Button className="w-full justify-center" onClick={() => { setIsMobileMenuOpen(false); navigate('/register'); }}>
                Register
              </Button>
            </div>
          )}
        </div>
      </div>

      <NotificationSidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
        {...notificationState}
      />
    </>
  );
}
