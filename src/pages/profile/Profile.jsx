import React, { useState, useEffect } from "react";
import { PageContainer } from "../../components/layout/PageContainer";
import { ProfileIdentity } from "../../components/profile/ProfileIdentity";
import { ProfileBio } from "../../components/profile/ProfileBio";
import { ProfileActions } from "../../components/profile/ProfileActions";
import { ProfilePostsGrid } from "../../components/profile/ProfilePostsGrid";
import { ProfileSkeleton } from "../../components/profile/ProfileSkeleton";
import { mockProfile } from "../../data/mockProfile";

export function Profile() {
  const [loading, setLoading] = useState(true);

  // Simulate network request
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <ProfileSkeleton />;
  }

  return (
    <PageContainer grid={false} className="py-8 max-w-5xl flex-1 min-h-0 overflow-y-auto no-scrollbar pb-20">
      <div className="flex flex-col">
        
        {/* Top Section with Light Orange Border */}
        <div className="border border-orange-200/60 rounded-3xl p-6 sm:p-8 mb-8 sm:mb-12 bg-gradient-to-b from-orange-50/30 to-transparent">
          {/* Username */}
          <h1 className="text-xl sm:text-2xl font-semibold mb-6 sm:mb-8 text-text-primary text-center sm:text-left">
            {mockProfile.username}
          </h1>
          
          {/* Profile Info Row: Avatar + Name and Stats */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 sm:mb-8">
            <ProfileIdentity user={mockProfile} />
          </div>

          {/* Bio */}
          <ProfileBio bio={mockProfile.bio} className="mb-6 sm:mb-8 mx-auto sm:mx-0" />

          {/* Actions */}
          <ProfileActions />
        </div>

        {/* Posts Grid */}
        <ProfilePostsGrid recipes={mockProfile.recipes} />
      </div>
    </PageContainer>
  );
}

