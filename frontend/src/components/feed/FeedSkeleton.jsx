import React from "react";
import { Skeleton } from "../ui/Skeleton";

function SkeletonCard() {
  return (
    <article className="rounded-xl border border-border bg-surface p-4 sm:p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <Skeleton className="h-10 w-10 rounded-full shimmer" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-3 w-32 shimmer" />
          <Skeleton className="h-2 w-24 shimmer" />
        </div>
      </div>

      {/* Recipe Content */}
      <div className="rounded-xl overflow-hidden border border-border">
        {/* Image */}
        <Skeleton className="aspect-[16/9] w-full rounded-none shimmer" />

        {/* Details */}
        <div className="p-4 bg-gray-50/50">
          <Skeleton className="h-5 w-3/4 mb-3 shimmer" />
          <Skeleton className="h-3 w-full mb-2 shimmer" />
          <Skeleton className="h-3 w-5/6 mb-4 shimmer" />
          
          <div className="flex gap-4 mb-4">
            <Skeleton className="h-4 w-16 shimmer" />
            <Skeleton className="h-4 w-16 shimmer" />
            <Skeleton className="h-4 w-24 shimmer" />
          </div>

          <div className="flex gap-2">
            <Skeleton className="h-6 w-20 rounded-full shimmer" />
            <Skeleton className="h-6 w-16 rounded-full shimmer" />
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between pt-4 mt-4 border-t border-border">
        <div className="flex gap-4">
          <Skeleton className="h-6 w-12 rounded-full shimmer" />
          <Skeleton className="h-6 w-12 rounded-full shimmer" />
          <Skeleton className="h-6 w-6 rounded-full shimmer" />
        </div>
        <Skeleton className="h-6 w-6 rounded-full shimmer" />
      </div>
    </article>
  );
}

export function FeedSkeleton({ count = 3 }) {
  return (
    <div className="flex flex-col gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
