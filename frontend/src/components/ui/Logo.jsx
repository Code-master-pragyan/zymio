import React from "react";
import { cn } from "../../utils/cn";
import { ChefHat } from "lucide-react";

export function Logo({ className, ...props }) {
  return (
    <div className={cn("flex items-center gap-2", className)} {...props}>
      <div className="hidden md:flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
        <ChefHat className="h-5 w-5" />
      </div>
      <span className="text-xl font-bold tracking-tight text-primary md:text-text-primary">
        Zymio
      </span>
    </div>
  );
}
