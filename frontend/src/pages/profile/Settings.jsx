import React, { useState, useEffect, useRef } from 'react';
import { PageContainer } from '../../components/layout/PageContainer';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { updateProfile } from '../../api/profile';
import { getEarningsProfile, updateEarningsProfile } from '../../api/earnings';
import { uploadFile } from '../../api/upload';
import toast from 'react-hot-toast';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { PRIMARY_DIET_OPTIONS, DIETARY_TAG_OPTIONS } from '../../utils/dietary.constants';
import { 
  User, 
  Utensils, 
  Coins, 
  Camera, 
  Loader2, 
  Globe, 
  MapPin, 
  FileText, 
  Settings as SettingsIcon,
  ChevronRight,
  ShieldCheck,
  LogOut
} from 'lucide-react';
import { Avatar } from '../../components/ui/Avatar';
import { Skeleton } from '../../components/ui/Skeleton';

export function Settings() {
  const { currentUser, refreshUser, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile'); // profile, diet, earnings
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [uploadingImage, setUploadingImage] = useState(false);
  const fileInputRef = useRef(null);

  // Profile fields state
  const [fullName, setFullName] = useState('');
  const [bio, setBio] = useState('');
  const [location, setLocation] = useState('');
  const [website, setWebsite] = useState('');
  const [profileImage, setProfileImage] = useState('');

  // Dietary preferences state
  const [primaryDiet, setPrimaryDiet] = useState('unclassified');
  const [dietaryTags, setDietaryTags] = useState([]);

  // Earnings profile state
  const [earningsEnabled, setEarningsEnabled] = useState(false);
  const [preferredPayoutMethod, setPreferredPayoutMethod] = useState('upi');
  const [accountHolderName, setAccountHolderName] = useState('');
  const [demoAccountNumber, setDemoAccountNumber] = useState('');
  const [upiId, setUpiId] = useState('');

  useEffect(() => {
    if (currentUser) {
      setFullName(currentUser.fullName || '');
      setBio(currentUser.bio || '');
      setLocation(currentUser.location || '');
      setWebsite(currentUser.website || '');
      setProfileImage(currentUser.profileImage || '');

      if (currentUser.preferences?.dietaryPreferences) {
        const prefs = currentUser.preferences.dietaryPreferences;
        if (prefs.primaryDiets && prefs.primaryDiets.length > 0) {
          setPrimaryDiet(prefs.primaryDiets[0]);
        }
        if (prefs.dietaryTags) {
          setDietaryTags(prefs.dietaryTags);
        }
      }
    }

    // Fetch creator payment details
    getEarningsProfile()
      .then(res => {
        if (res.data) {
          setEarningsEnabled(res.data.earningsEnabled);
          setPreferredPayoutMethod(res.data.preferredPayoutMethod || 'upi');
          setAccountHolderName(res.data.accountHolderName || '');
          setDemoAccountNumber(res.data.maskedAccountNumber || '');
          setUpiId(res.data.upiId || '');
        }
      })
      .catch(err => console.error('Failed to fetch earnings profile:', err))
      .finally(() => {
        setInitialLoading(false);
      });
  }, [currentUser]);

  // Handle profile image upload
  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      const result = await uploadFile(file, 'zymio_profiles');
      setProfileImage(result.url);
      
      // Update directly on user profile
      await updateProfile({ profileImage: result.url });
      await refreshUser();
      toast.success('Profile picture updated!');
    } catch (error) {
      toast.error(error.message || 'Failed to upload image');
    } finally {
      setUploadingImage(false);
    }
  };

  const handlePrimaryDietClick = (value) => {
    setPrimaryDiet((prev) => (prev === value ? 'unclassified' : value));
  };

  const handleDietaryTagClick = (value) => {
    setDietaryTags((prev) => {
      const isSelected = prev.includes(value);
      if (isSelected) {
        return prev.filter((t) => t !== value);
      } else {
        return [...prev, value];
      }
    });
  };

  const handleSaveProfile = async () => {
    setLoading(true);
    try {
      await updateProfile({ fullName, bio, location, website });
      await refreshUser();
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveDiet = async () => {
    setLoading(true);
    try {
      await updateProfile({
        dietaryPreferences: {
          primaryDiets: primaryDiet && primaryDiet !== 'unclassified' ? [primaryDiet] : [],
          dietaryTags,
        }
      });
      await refreshUser();
      toast.success('Dietary preferences saved');
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to save dietary preferences');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveEarnings = async () => {
    setLoading(true);
    try {
      const earningsData = {
        earningsEnabled,
        preferredPayoutMethod,
        accountHolderName,
        upiId
      };
      if (!demoAccountNumber.includes('•') && demoAccountNumber.trim() !== '') {
        earningsData.demoAccountNumber = demoAccountNumber;
      }
      await updateEarningsProfile(earningsData);
      toast.success('Earnings settings saved');
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to save earnings settings');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const tabs = [
    {
      id: 'profile',
      label: 'Edit Profile',
      desc: 'Update bio, links, and profile details',
      icon: <User className="w-5 h-5" />
    },
    {
      id: 'diet',
      label: 'Dietary Preferences',
      desc: 'Set preferred diets & filters',
      icon: <Utensils className="w-5 h-5" />
    },
    {
      id: 'earnings',
      label: 'Creator Earnings',
      desc: 'Setup simulated payment tips',
      icon: <Coins className="w-5 h-5" />
    }
  ];

  return (
    <PageContainer grid={false} className="flex-1 min-h-0 py-8 px-4 sm:px-6 max-w-5xl mx-auto w-full overflow-y-auto no-scrollbar">
      <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start min-h-full pb-16 md:pb-0">
        
        {/* Left Side: Navigation Panel */}
        <div className="w-full md:w-80 bg-surface border border-border rounded-2xl p-4 shadow-sm space-y-6 shrink-0">
          <div>
            <h2 className="text-xl font-bold text-text-primary flex items-center gap-2">
              <SettingsIcon className="w-5 h-5 text-primary" />
              Settings
            </h2>
            <p className="text-xs text-text-secondary mt-1">Manage your account preferences</p>
          </div>

          {/* Quick Profile Overview */}
          {currentUser && (
            <div className="flex items-center gap-3 p-3 bg-gray-50/70 border border-gray-100 rounded-xl">
              <Avatar 
                src={profileImage || currentUser.profileImage} 
                alt={currentUser.fullName}
                fallback={currentUser.fullName?.[0]} 
                size="md"
                className="border border-border/50 animate-fade-in"
              />
              <div className="min-w-0">
                <h4 className="text-sm font-semibold text-text-primary truncate">{currentUser.fullName}</h4>
                <p className="text-xs text-text-secondary truncate">@{currentUser.username}</p>
              </div>
            </div>
          )}

          {/* Navigation Items */}
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl transition-all text-left cursor-pointer ${
                    isActive 
                      ? 'bg-primary/10 text-primary border border-primary/20 shadow-sm font-medium'
                      : 'hover:bg-surface-hover text-text-secondary border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-1.5 rounded-lg ${isActive ? 'bg-primary/20 text-primary' : 'bg-gray-100 text-gray-500'}`}>
                      {tab.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold leading-none">{tab.label}</h4>
                      <p className="text-[10px] text-text-secondary mt-1">{tab.desc}</p>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? 'translate-x-0.5 text-primary' : 'text-gray-400'}`} />
                </button>
              );
            })}
          </nav>

          <div className="pt-4 mt-4 border-t border-border">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 text-red-500 transition-colors text-left cursor-pointer"
            >
              <div className="p-1.5 rounded-lg bg-red-100/50">
                <LogOut className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-semibold leading-none">Log Out</h4>
            </button>
          </div>
        </div>

        {/* Right Side: Tab Panel Content */}
        <div className="flex-1 w-full bg-surface border border-border rounded-2xl shadow-sm p-6 sm:p-8 min-h-[500px] flex flex-col">
          
          {initialLoading ? (
            <div className="space-y-6 flex-1 flex flex-col">
              <div className="space-y-2">
                <Skeleton className="h-6 w-40" />
                <Skeleton className="h-4 w-80" />
              </div>

              {activeTab === 'profile' && (
                <div className="space-y-6 flex-1">
                  <div className="flex flex-col sm:flex-row items-center gap-5 p-5 bg-gray-50 border border-gray-100 rounded-2xl">
                    <Skeleton className="w-20 h-20 rounded-full shrink-0" />
                    <div className="w-full space-y-2">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-3 w-64" />
                      <Skeleton className="h-8 w-28 rounded-lg" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-20" />
                      <Skeleton className="h-10 w-full rounded-xl" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-20" />
                      <Skeleton className="h-24 w-full rounded-xl" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-10 w-full rounded-xl" />
                      </div>
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-10 w-full rounded-xl" />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'diet' && (
                <div className="space-y-6 flex-1">
                  <div className="space-y-3">
                    <Skeleton className="h-4 w-36" />
                    <div className="flex gap-2">
                      <Skeleton className="h-8 w-24 rounded-full" />
                      <Skeleton className="h-8 w-24 rounded-full" />
                      <Skeleton className="h-8 w-24 rounded-full" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Skeleton className="h-4 w-44" />
                    <div className="flex flex-wrap gap-2">
                      <Skeleton className="h-8 w-20 rounded-full" />
                      <Skeleton className="h-8 w-28 rounded-full" />
                      <Skeleton className="h-8 w-24 rounded-full" />
                      <Skeleton className="h-8 w-32 rounded-full" />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'earnings' && (
                <div className="space-y-6 flex-1">
                  <Skeleton className="h-16 w-full rounded-xl" />
                  <div className="flex items-center justify-between p-4 bg-gray-50 border border-gray-100 rounded-xl">
                    <div className="space-y-1">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-3 w-56" />
                    </div>
                    <Skeleton className="h-6 w-10 rounded-full" />
                  </div>
                </div>
              )}

              <div className="pt-6 border-t border-border flex justify-end mt-auto">
                <Skeleton className="h-10 w-28 rounded-xl" />
              </div>
            </div>
          ) : (
            <>
              {/* Edit Profile Tab */}
              {activeTab === 'profile' && (
            <div className="space-y-6 flex-1 flex flex-col">
              <div>
                <h3 className="text-lg font-bold text-text-primary">Edit Profile</h3>
                <p className="text-sm text-text-secondary mt-0.5">Keep your profile fresh and updated for the Zymio community.</p>
              </div>

              {/* Avatar Update Area */}
              <div className="flex flex-col sm:flex-row items-center gap-5 p-5 bg-gray-50 border border-gray-100 rounded-2xl">
                <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                  <Avatar 
                    src={profileImage} 
                    alt={fullName}
                    fallback={fullName?.[0]} 
                    className="w-20 h-20 ring-4 ring-white shadow-md transition-opacity group-hover:opacity-85" 
                  />
                  <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Camera className="w-5 h-5 text-white" />
                  </div>
                  {uploadingImage && (
                    <div className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center">
                      <Loader2 className="w-6 h-6 text-white animate-spin" />
                    </div>
                  )}
                </div>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageChange} 
                  className="hidden" 
                  accept="image/*"
                />
                <div className="text-center sm:text-left space-y-1.5">
                  <h4 className="text-sm font-semibold text-text-primary">Profile Picture</h4>
                  <p className="text-xs text-text-secondary max-w-xs">PNG, JPG, or GIF up to 5MB. Directly uploaded to Cloudinary.</p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploadingImage}
                  >
                    Change photo
                  </Button>
                </div>
              </div>

              {/* Profile Fields */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-text-primary mb-1.5">Full Name</label>
                  <Input 
                    type="text" 
                    placeholder="Enter your name" 
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    icon={User}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-text-primary mb-1.5">Bio</label>
                  <div className="relative w-full">
                    <FileText className="absolute left-3.5 top-3.5 text-gray-400" size={18} />
                    <textarea 
                      placeholder="Tell us a little bit about yourself, your cooking style, and recipes..."
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      rows={3}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50/50 border border-gray-200 text-sm text-text-primary rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all duration-200 resize-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-text-primary mb-1.5">Location</label>
                    <Input 
                      type="text" 
                      placeholder="e.g. San Francisco, CA" 
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      icon={MapPin}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-text-primary mb-1.5">Website</label>
                    <Input 
                      type="url" 
                      placeholder="https://example.com" 
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      icon={Globe}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-border flex justify-end mt-auto">
                <Button onClick={handleSaveProfile} disabled={loading} variant="primary" className="w-full sm:w-auto">
                  {loading ? 'Saving...' : 'Save Profile'}
                </Button>
              </div>
            </div>
          )}

          {/* Dietary Preferences Tab */}
          {activeTab === 'diet' && (
            <div className="space-y-6 flex-1 flex flex-col">
              <div>
                <h3 className="text-lg font-bold text-text-primary">Dietary Preferences</h3>
                <p className="text-sm text-text-secondary mt-0.5">Customize your diet profile to personalize what you see on Zymio feed.</p>
              </div>

              {/* Diet Type */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-text-primary">Primary Diet Type</h4>
                <div className="flex flex-wrap gap-2">
                  {PRIMARY_DIET_OPTIONS.map((option) => {
                    const isSelected = primaryDiet === option.value;
                    return (
                      <Badge
                        key={option.value}
                        variant={isSelected ? 'default' : 'outline'}
                        onClick={() => handlePrimaryDietClick(option.value)}
                        className={`cursor-pointer px-4 py-2 text-sm transition-all duration-200 border-2 ${
                          isSelected 
                            ? 'bg-primary text-white border-primary shadow-sm' 
                            : 'hover:bg-surface-hover hover:border-gray-300'
                        }`}
                      >
                        {option.label}
                      </Badge>
                    );
                  })}
                </div>
              </div>

              {/* Additional preferences */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-text-primary">Additional Filter Tags</h4>
                <p className="text-xs text-text-secondary">Exclude or filter recipes containing these items:</p>
                <div className="flex flex-wrap gap-2">
                  {DIETARY_TAG_OPTIONS.map((option) => {
                    const isSelected = dietaryTags.includes(option.value);
                    return (
                      <Badge
                        key={option.value}
                        variant={isSelected ? 'default' : 'outline'}
                        onClick={() => handleDietaryTagClick(option.value)}
                        className={`cursor-pointer px-4 py-2 text-sm transition-all duration-200 border-2 ${
                          isSelected 
                            ? 'bg-primary text-white border-primary shadow-sm' 
                            : 'hover:bg-surface-hover hover:border-gray-300'
                        }`}
                      >
                        {option.label}
                      </Badge>
                    );
                  })}
                </div>
              </div>

              <div className="pt-6 border-t border-border flex justify-end mt-auto">
                <Button onClick={handleSaveDiet} disabled={loading} variant="primary" className="w-full sm:w-auto">
                  {loading ? 'Saving...' : 'Save Preferences'}
                </Button>
              </div>
            </div>
          )}

          {/* Creator Earnings Tab */}
          {activeTab === 'earnings' && (
            <div className="space-y-6 flex-1 flex flex-col">
              <div>
                <h3 className="text-lg font-bold text-text-primary">Creator Earnings (Simulated)</h3>
                <p className="text-sm text-text-secondary mt-0.5">Let your followers support your recipes by sending tips via Razorpay.</p>
              </div>

              <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-200 p-4 rounded-xl flex gap-3 items-start">
                <ShieldCheck className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-orange-800">Local Sandbox Mode</h4>
                  <p className="text-xs text-orange-700 leading-relaxed">
                    This settings profile accepts mockup payment identifiers for demo purposes. No real money operations or transfers are performed.
                  </p>
                </div>
              </div>

              {/* Tips Toggle Row */}
              <div className="flex items-center justify-between p-4 bg-gray-50 border border-gray-100 rounded-xl cursor-pointer">
                <div className="cursor-pointer">
                  <h4 className="text-sm font-semibold text-text-primary cursor-pointer">Accept recipe tips</h4>
                  <p className="text-xs text-text-secondary mt-0.5 cursor-pointer">Allow users to tip you on your published posts</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer cursor-pointer" 
                    checked={earningsEnabled}
                    onChange={(e) => setEarningsEnabled(e.target.checked)}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary cursor-pointer"></div>
                </label>
              </div>

              {/* Earnings Form fields if enabled */}
              {earningsEnabled && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-text-primary mb-1.5">Payout Method</label>
                      <select 
                        value={preferredPayoutMethod}
                        onChange={(e) => setPreferredPayoutMethod(e.target.value)}
                        className="w-full bg-gray-50/50 border border-gray-200 text-text-primary text-sm rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary block p-3 outline-none transition-all cursor-pointer"
                      >
                        <option value="upi">UPI ID</option>
                        <option value="bank">Bank Account</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-text-primary mb-1.5">Account Holder Name</label>
                      <Input 
                        type="text" 
                        placeholder="e.g. Jane Doe" 
                        value={accountHolderName}
                        onChange={(e) => setAccountHolderName(e.target.value)}
                        icon={User}
                      />
                    </div>
                  </div>

                  {preferredPayoutMethod === 'upi' ? (
                    <div>
                      <label className="block text-sm font-semibold text-text-primary mb-1.5">Demo UPI ID</label>
                      <Input 
                        type="text" 
                        placeholder="e.g. user@upi" 
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        icon={Globe}
                      />
                    </div>
                  ) : (
                    <div>
                      <label className="block text-sm font-semibold text-text-primary mb-1.5">Demo Account Number</label>
                      <Input 
                        type="text" 
                        placeholder="e.g. 9876543210" 
                        value={demoAccountNumber}
                        onChange={(e) => setDemoAccountNumber(e.target.value)}
                        icon={FileText}
                      />
                    </div>
                  )}
                </div>
              )}

              <div className="pt-6 border-t border-border flex justify-end mt-auto">
                <Button onClick={handleSaveEarnings} disabled={loading} variant="primary" className="w-full sm:w-auto">
                  {loading ? 'Saving...' : 'Save Settings'}
                </Button>
              </div>
            </div>
          )}
            </>
          )}

        </div>
      </div>
    </PageContainer>
  );
}
