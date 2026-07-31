import React from "react";
import { Coffee } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../ui/Button";

export function FeedEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center animate-in fade-in">
      <div className="bg-surface rounded-full p-6 mb-6 shadow-sm border border-border/50">
        <Coffee className="w-12 h-12 text-text-secondary" />
      </div>
      <h3 className="text-xl font-bold text-text-primary mb-2">
        Your feed is empty
      </h3>
      <p className="text-text-secondary max-w-sm mb-8">
        Follow people to discover amazing recipes and culinary inspiration.
      </p>
      <Link to="/search">
        <Button variant="primary">Discover People</Button>
      </Link>
    </div>
  );
}
