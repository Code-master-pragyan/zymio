import React from "react";
import { cn } from "../../utils/cn";

export function Sidebar({ className, children, ...props }) {
  return (
    <aside
      className={cn("hidden lg:block", className)}
      {...props}
    >
      <div className="flex flex-col gap-6">
        {children}
      </div>
    </aside>
  );
}
