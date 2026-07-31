import React from 'react';

export function NotificationSkeleton() {
  return (
    <div className="flex items-center gap-4 p-4 animate-pulse">
      <div className="h-12 w-12 rounded-full bg-gray-200 dark:bg-gray-800" />
      <div className="flex-1 space-y-2">
        <div className="h-4 w-3/4 rounded bg-gray-200 dark:bg-gray-800" />
        <div className="h-3 w-1/4 rounded bg-gray-200 dark:bg-gray-800" />
      </div>
      <div className="h-10 w-10 rounded bg-gray-200 dark:bg-gray-800" />
    </div>
  );
}
