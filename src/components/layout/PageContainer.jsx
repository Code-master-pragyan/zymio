import React from "react";
import { cn } from "../../utils/cn";

export function PageContainer({ className, children, grid = true, ...props }) {
  return (
    <main
      className={cn("mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full", className)}
      {...props}
    >
      {grid ? (
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(280px,3fr)] gap-8 h-full">
          {children}
        </div>
      ) : (
        <div className="h-full w-full">{children}</div>
      )}
    </main>
  );
}
