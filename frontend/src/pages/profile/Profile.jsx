import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { PageContainer } from "../../components/layout/PageContainer";
import { ProfileIdentity } from "../../components/profile/ProfileIdentity";
import { ProfileBio } from "../../components/profile/ProfileBio";
import { ProfileActions } from "../../components/profile/ProfileActions";
import { ProfilePostsGrid } from "../../components/profile/ProfilePostsGrid";
import { ProfileSkeleton } from "../../components/profile/ProfileSkeleton";
import { EditProfileModal } from "../../components/profile/EditProfileModal";
import { FollowersFollowingModal } from "../../components/profile/FollowersFollowingModal";
import { useAuth } from "../../context/AuthContext";
import { useProfile } from "../../hooks/useProfile";

export function Profile() {
  const { id } = useParams();
  const { currentUser } = useAuth();
  const { profileData, loading: profileLoading, fetchProfile, updateProfile } = useProfile();
  
  const [recipes, setRecipes] = useState([]);
  const [loadingRecipes, setLoadingRecipes] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isFollowModalOpen, setIsFollowModalOpen] = useState(false);
  const [initialFollowTab, setInitialFollowTab] = useState("followers");

  const isOwner = !id || (currentUser && id === currentUser.username);

  useEffect(() => {
    const targetUsername = isOwner ? currentUser?.username : id;
    if (targetUsername) {
      fetchProfile(targetUsername, isOwner);
      
      // Fetch user's recipes
      import('../../api/recipe').then(({ getUserRecipes }) => {
        setLoadingRecipes(true);
        getUserRecipes(targetUsername)
          .then(data => setRecipes(data))
          .catch(err => console.error('Failed to load recipes', err))
          .finally(() => setLoadingRecipes(false));
      });
    }
  }, [id, currentUser, isOwner, fetchProfile]);

  if (profileLoading || !profileData) {
    return <ProfileSkeleton />;
  }

  return (
    <PageContainer grid={false} className="py-8 px-0 sm:px-6 lg:px-8 max-w-5xl flex-1 min-h-0 overflow-y-auto no-scrollbar pb-20">
      <div className="flex flex-col">
        
        {/* Top Section with Light Orange Border */}
        <div className="border border-orange-200/60 border-x-0 sm:border-x rounded-none sm:rounded-3xl p-4 sm:p-8 mb-4 sm:mb-12 bg-gradient-to-b from-orange-50/30 to-transparent">
          {/* Username */}
          <h1 className="text-sm sm:text-2xl font-semibold mb-3 sm:mb-8 text-text-primary text-left px-4 sm:px-0">
            @{profileData.username}
          </h1>
          
          {/* Profile Info Row: Avatar + Name and Stats */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-8 px-4 sm:px-0">
            <ProfileIdentity 
              user={profileData} 
              onFollowersClick={() => {
                setInitialFollowTab("followers");
                setIsFollowModalOpen(true);
              }}
              onFollowingClick={() => {
                setInitialFollowTab("following");
                setIsFollowModalOpen(true);
              }}
            />
          </div>

          {/* Bio */}
          <ProfileBio bio={profileData.bio} location={profileData.location} website={profileData.website} className="mb-6 sm:mb-8 mx-0 px-4 sm:px-0" />

          {/* Actions */}
          <div className="px-4 sm:px-0">
            <ProfileActions isOwner={isOwner} onEditClick={() => setIsEditModalOpen(true)} userId={profileData._id} />
          </div>
        </div>

        {/* Posts Grid */}
        {loadingRecipes ? (
          <div className="flex justify-center p-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : (
          <ProfilePostsGrid 
            recipes={recipes} 
            isOwner={isOwner} 
            onDeleteSuccess={(deletedId) => {
              setRecipes(prev => prev.filter(r => r._id !== deletedId));
            }} 
          />
        )}
      </div>

      <EditProfileModal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
        profileData={profileData}
        onUpdate={updateProfile}
      />
      <FollowersFollowingModal
        isOpen={isFollowModalOpen}
        onClose={() => setIsFollowModalOpen(false)}
        initialTab={initialFollowTab}
        userId={profileData?._id}
      />
    </PageContainer>
  );
}
