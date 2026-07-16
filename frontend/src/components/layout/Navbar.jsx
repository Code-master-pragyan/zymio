import React from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { Button } from "../ui/Button";
import { Logo } from "../ui/Logo";
import { cn } from "../../utils/cn";

export function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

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
          <Button variant="outline" className="hidden sm:inline-flex" onClick={() => navigate('/login')}>
            Login
          </Button>
          <Button onClick={() => navigate('/register')}>Register</Button>
        </div>
      </div>
    </header>
  );
}
