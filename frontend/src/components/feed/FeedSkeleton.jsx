import React from "react";
import { Skeleton } from "../ui/Skeleton";

function SkeletonCard() {
  return (
    <article className="bg-surface transition-all border-b border-border pb-4 sm:overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 sm:px-5 sm:py-4">
        <div className="flex items-center gap-3">
          <Skeleton className="w-8 h-8 sm:w-10 sm:h-10 rounded-full shimmer" />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-24 shimmer" />
            <Skeleton className="h-3 w-16 shimmer sm:hidden" />
          </div>
        </div>
        <Skeleton className="h-8 w-8 rounded-full shimmer" />
      </div>

      {/* Recipe Content (Media) */}
      <div className="relative w-full overflow-hidden">
        <Skeleton className="aspect-square w-full rounded-none shimmer" />
      </div>

      {/* Actions */}
      <div className="px-4 sm:px-5 pt-2">
        <div className="flex items-center justify-between">
          <div className="flex gap-2 -ml-2">
            <Skeleton className="h-8 w-12 rounded-full shimmer" />
            <Skeleton className="h-8 w-12 rounded-full shimmer" />
            <Skeleton className="h-8 w-12 rounded-full shimmer" />
            <Skeleton className="h-8 w-8 rounded-full shimmer" />
          </div>
          <Skeleton className="h-8 w-8 rounded-full shimmer -mr-2" />
        </div>
      </div>

      {/* Caption & Details Section */}
      <div className="px-4 sm:px-5 mt-3 sm:pb-5 space-y-2">
        <Skeleton className="h-4 w-3/4 shimmer" />
        <Skeleton className="h-4 w-1/3 shimmer" />
      </div>
    </article>
  );
}

export function FeedSkeleton({ count = 3 }) {
  return (
    <div className="flex flex-col gap-0">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
