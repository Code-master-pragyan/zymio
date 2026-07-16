import React from "react";
import { Skeleton } from "../ui/Skeleton";
import { PageContainer } from "../layout/PageContainer";

export function ProfileSkeleton() {
  return (
    <PageContainer grid={false} className="py-8 max-w-5xl flex-1 min-h-0 overflow-y-auto pb-20">
      <div className="flex flex-col animate-pulse">
        
        {/* Top Section with Light Orange Border */}
        <div className="border border-orange-200/60 rounded-3xl p-6 sm:p-8 mb-8 sm:mb-12 bg-gradient-to-b from-orange-50/30 to-transparent">
          {/* Username */}
          <div className="mb-6 sm:mb-8">
            <Skeleton className="h-6 w-32 mx-auto sm:mx-0" />
          </div>

          {/* Profile Info Row */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8 mb-6 sm:mb-8 w-full">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <Skeleton className="w-24 h-24 sm:w-[130px] sm:h-[130px] rounded-full" />
            </div>

            <div className="flex flex-col justify-start items-center sm:items-start pt-1 sm:pt-3 gap-3 ml-10">
              {/* Display Name */}
              <Skeleton className="h-8 sm:h-10 w-48 sm:w-64" />

              {/* Stats */}
              <div className="flex items-center justify-center sm:justify-start gap-6 sm:gap-10 mt-3">
                <div className="flex flex-col items-center sm:items-start gap-2">
                  <Skeleton className="h-6 w-10 sm:w-12" />
                  <Skeleton className="h-4 w-12 sm:w-16" />
                </div>
                <div className="flex flex-col items-center sm:items-start gap-2">
                  <Skeleton className="h-6 w-12 sm:w-16" />
                  <Skeleton className="h-4 w-16 sm:w-20" />
                </div>
                <div className="flex flex-col items-center sm:items-start gap-2">
                  <Skeleton className="h-6 w-12 sm:w-16" />
                  <Skeleton className="h-4 w-16 sm:w-20" />
                </div>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="flex flex-col items-center sm:items-start gap-2 max-w-2xl mb-8 mx-auto sm:mx-0">
            <Skeleton className="h-5 w-12 mb-2" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-4/6" />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
            <Skeleton className="h-10 w-32 rounded-lg" />
            <Skeleton className="h-10 w-36 rounded-lg" />
            <Skeleton className="h-10 w-28 rounded-lg" />
          </div>
        </div>

        {/* Posts Section */}
        <div className="flex flex-col gap-6">
          <div className="border-b border-border/50 pb-4">
            <Skeleton className="h-8 w-24" />
          </div>
          
          <div className="grid grid-cols-3 gap-px">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
              <div key={i} className="aspect-square w-full">
                <Skeleton className="h-full w-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
