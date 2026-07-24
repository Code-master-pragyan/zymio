import { useState, useCallback } from 'react';
import { getCurrentProfile, getProfile, updateProfile as updateProfileApi } from '../api/profile';
import toast from 'react-hot-toast';

export const useProfile = () => {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProfile = useCallback(async (username, isOwner) => {
    setLoading(true);
    setError(null);
    try {
      let data;
      if (isOwner) {
        data = await getCurrentProfile();
      } else {
        data = await getProfile(username);
      }
      setProfileData(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load profile');
      toast.error(err.response?.data?.message || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  }, []);

  const updateProfile = async (data) => {
    try {
      const updatedUser = await updateProfileApi(data);
      setProfileData(updatedUser);
      toast.success('Profile updated successfully');
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
      return false;
    }
  };

  return { profileData, loading, error, fetchProfile, updateProfile };
};
