import React from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { Bell } from "lucide-react";
import { Button } from "../ui/Button";
import { Logo } from "../ui/Logo";
import { Avatar } from "../ui/Avatar";
import { cn } from "../../utils/cn";
import { useAuth } from "../../context/AuthContext";

export function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, currentUser } = useAuth();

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
              <button className="relative p-2 text-text-secondary hover:text-primary transition-colors cursor-pointer rounded-full hover:bg-gray-100">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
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
  );
}
