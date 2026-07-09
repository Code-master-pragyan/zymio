import React from "react";
import { cn } from "../../utils/cn";
import { User } from "lucide-react";

export function Avatar({ src, alt, fallback, className, ...props }) {
  const [error, setError] = React.useState(false);

  return (
    <div
      className={cn(
        "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full bg-gray-100",
        className
      )}
      {...props}
    >
      {src && !error ? (
        <img
          src={src}
          alt={alt}
          className="aspect-square h-full w-full object-cover"
          onError={() => setError(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-text-secondary font-medium">
          {fallback || <User className="h-5 w-5" />}
        </div>
      )}
    </div>
  );
}
