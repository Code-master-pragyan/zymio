import React from "react";
import { Skeleton } from "../../../components/ui/Skeleton";

function SkeletonCard() {
  return (
    <div className="flex items-center gap-4 p-4 rounded-xl border border-border bg-surface">
      {/* Avatar */}
      <Skeleton className="w-14 h-14 rounded-full shrink-0 shimmer" />
      
      {/* Info */}
      <div className="flex-1 min-w-0 flex flex-col gap-2">
        <Skeleton className="h-4 w-32 shimmer" />
        <Skeleton className="h-3 w-24 shimmer" />
        <Skeleton className="h-3 w-48 shimmer" />
      </div>

      {/* Button */}
      <Skeleton className="h-9 w-24 rounded-md shrink-0 shimmer" />
    </div>
  );
}

export function SearchSkeleton({ count = 6 }) {
  return (
    <div className="flex flex-col gap-3">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
