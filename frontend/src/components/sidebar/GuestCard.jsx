import React from "react";
import { Link } from "react-router-dom";
import { Users } from "lucide-react";
import { Button } from "../ui/Button";

export function GuestCard() {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-surface p-6 shadow-sm text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-4">
        <Users className="h-6 w-6 text-primary" />
      </div>
      <h3 className="text-lg font-semibold text-text-primary mb-2">
        Join the Zymio Community
      </h3>
      <p className="text-sm text-text-secondary mb-6">
        Share recipes. Discover amazing food. Save your favourites.
      </p>
      
      <div className="flex flex-col w-full gap-3">
        <Link to="/login" className="w-full">
          <Button className="w-full">Login</Button>
        </Link>
        <Link to="/register" className="w-full">
          <Button variant="outline" className="w-full">Create Account</Button>
        </Link>
      </div>
    </div>
  );
}
