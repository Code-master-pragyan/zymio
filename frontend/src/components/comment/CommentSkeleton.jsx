import React from 'react';
import { Skeleton } from '../ui/Skeleton';

export function CommentSkeleton() {
  return (
    <div className="flex flex-col gap-5 px-4 py-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex gap-3">
          <Skeleton className="h-8 w-8 rounded-full shrink-0 shimmer" />
          <div className="flex-1 flex flex-col gap-2 pt-1">
            <div className="flex items-center gap-2">
              <Skeleton className="h-3 w-24 shimmer" />
              <Skeleton className="h-3 w-16 shimmer" />
            </div>
            <Skeleton className="h-3 w-full shimmer" />
            <Skeleton className="h-3 w-3/4 shimmer" />
            <div className="flex gap-4 mt-1">
              <Skeleton className="h-3 w-8 shimmer" />
              <Skeleton className="h-3 w-10 shimmer" />
            </div>
          </div>
          <Skeleton className="h-4 w-4 rounded-full shrink-0 shimmer" />
        </div>
      ))}
    </div>
  );
}
