import React, { useState, useEffect } from 'react';
import { getEarningsSummary, getEarningsByRecipe, getTipHistory } from '../../api/earnings';
import { IndianRupee, TrendingUp, Calendar, Heart, Receipt, Sparkles, ArrowUpRight, Coffee } from 'lucide-react';
import { Avatar } from '../../components/ui/Avatar';
import { Skeleton } from '../../components/ui/Skeleton';
import { useAuth } from '../../context/AuthContext';

export function Earnings() {
  const [summary, setSummary] = useState(null);
  const [recipes, setRecipes] = useState([]);
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();

  useEffect(() => {
    const fetchEarnings = async () => {
      try {
        const [sumRes, recRes, histRes] = await Promise.all([
          getEarningsSummary(),
          getEarningsByRecipe(),
          getTipHistory({ limit: 10 })
        ]);
        
        setSummary(sumRes.data);
        setRecipes(recRes.data);
        setTips(histRes.data.tips);
      } catch (error) {
        console.error("Failed to load earnings", error);
      } finally {
        setLoading(false);
      }
    };
    fetchEarnings();
  }, []);

  return (
    <div className="flex-1 min-h-0 overflow-y-auto feed-scrollbar bg-bg-base">
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        
        {/* Hero Header */}
        <div className="relative mb-8 rounded-2xl overflow-hidden bg-gradient-to-br from-[#FF9F1C] via-[#FFB347] to-[#FFCC33] p-6 sm:p-8 text-white shadow-lg">
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/10 -translate-y-1/2 translate-x-1/3 blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white/10 translate-y-1/2 -translate-x-1/3 blur-2xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles size={20} className="text-white/80" />
                <span className="text-xs font-semibold uppercase tracking-wider text-white/80">Creator Dashboard</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold">
                Welcome back, {currentUser?.fullName?.split(' ')[0] || 'Creator'}!
              </h1>
              <p className="text-white/80 mt-1 text-sm sm:text-base">
                Track your tips, earnings, and recipe performance.
              </p>
            </div>
            <div className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-bold rounded-full border border-white/30 shadow-sm flex items-center gap-1.5 shrink-0">
              <span className="w-2 h-2 rounded-full bg-green-300 animate-pulse" />
              TEST MODE
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
          <SummaryCard 
            title="Total Earnings" 
            amount={summary?.totalEarnings} 
            icon={<IndianRupee size={18} />}
            iconBg="bg-gradient-to-br from-amber-400 to-orange-500"
            loading={loading}
          />
          <SummaryCard 
            title="This Month" 
            amount={summary?.thisMonthEarnings} 
            icon={<TrendingUp size={18} />}
            iconBg="bg-gradient-to-br from-emerald-400 to-green-600"
            loading={loading}
          />
          <SummaryCard 
            title="This Week" 
            amount={summary?.thisWeekEarnings} 
            icon={<Calendar size={18} />}
            iconBg="bg-gradient-to-br from-blue-400 to-indigo-600"
            loading={loading}
          />
          <SummaryCard 
            title="Tips Received" 
            amount={summary?.totalTips} 
            prefix=""
            icon={<Heart size={18} />}
            iconBg="bg-gradient-to-br from-pink-400 to-rose-600"
            loading={loading}
          />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          
          {/* Earnings by Recipe */}
          <div className="lg:col-span-3">
            <div className="bg-surface border border-border rounded-2xl shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 bg-primary/10 rounded-lg">
                    <Receipt size={16} className="text-primary" />
                  </div>
                  <h2 className="text-base font-bold text-text-primary">Earnings by Recipe</h2>
                </div>
                {!loading && recipes.length > 0 && (
                  <span className="text-xs text-text-secondary bg-gray-100 px-2.5 py-1 rounded-full font-medium">
                    {recipes.length} recipe{recipes.length !== 1 ? 's' : ''}
                  </span>
                )}
              </div>
              
              {loading ? (
                <div className="p-4 space-y-3">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="flex items-center gap-4 p-3">
                      <Skeleton className="w-11 h-11 rounded-xl shrink-0" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-4 w-2/3 rounded-lg" />
                        <Skeleton className="h-3 w-1/3 rounded-lg" />
                      </div>
                      <Skeleton className="h-5 w-16 rounded-lg" />
                    </div>
                  ))}
                </div>
              ) : recipes.length > 0 ? (
                <div className="divide-y divide-border">
                  {recipes.map((recipe, index) => (
                    <div key={recipe._id} className="px-5 py-3.5 flex items-center gap-4 hover:bg-surface-hover transition-colors group">
                      <div className="text-xs font-bold text-text-secondary/50 w-5 text-center shrink-0">
                        {index + 1}
                      </div>
                      {recipe.image ? (
                        <img src={recipe.image} alt={recipe.title} className="w-11 h-11 rounded-xl object-cover ring-1 ring-border shrink-0" />
                      ) : (
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center shrink-0">
                          <Coffee className="text-gray-400" size={18} />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm text-text-primary truncate group-hover:text-primary transition-colors">{recipe.title}</h4>
                        <p className="text-xs text-text-secondary mt-0.5">{recipe.tipCount} tip{recipe.tipCount !== 1 ? 's' : ''} received</p>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-bold text-sm text-text-primary flex items-center gap-1">
                          ₹{recipe.totalEarnings?.toLocaleString()}
                          <ArrowUpRight size={14} className="text-green-500" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState 
                  icon={<Receipt size={32} className="text-gray-300" />}
                  title="No recipe earnings yet"
                  subtitle="When people tip your recipes, earnings will show up here."
                />
              )}
            </div>
          </div>

          {/* Recent Tips */}
          <div className="lg:col-span-2">
            <div className="bg-surface border border-border rounded-2xl shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-border flex items-center gap-2.5">
                <div className="p-1.5 bg-pink-50 rounded-lg">
                  <Heart size={16} className="text-pink-500" />
                </div>
                <h2 className="text-base font-bold text-text-primary">Recent Tips</h2>
              </div>
              
              {loading ? (
                <div className="p-4 space-y-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="flex gap-3 items-center">
                      <Skeleton className="w-9 h-9 rounded-full shrink-0" />
                      <div className="space-y-1.5 flex-1">
                        <Skeleton className="h-3.5 w-3/4" />
                        <Skeleton className="h-2.5 w-1/2" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : tips.length > 0 ? (
                <div className="divide-y divide-border/50">
                  {tips.map((tip) => (
                    <div key={tip._id} className="px-5 py-3.5 flex gap-3 items-center hover:bg-surface-hover transition-colors">
                      <Avatar src={tip.sender?.profileImage} alt={tip.sender?.username} className="w-9 h-9 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-text-primary leading-snug">
                          <span className="font-semibold">{tip.sender?.username || 'Anonymous'}</span>
                          {' '}tipped{' '}
                          <span className="font-bold text-[#FF9F1C]">₹{tip.amount}</span>
                        </p>
                        <p className="text-xs text-text-secondary truncate mt-0.5">
                          {tip.post?.title || 'Deleted Recipe'}
                        </p>
                      </div>
                      <span className="text-[10px] text-text-secondary shrink-0 tabular-nums">
                        {formatRelativeTime(tip.createdAt)}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState 
                  icon={<Heart size={32} className="text-gray-300" />}
                  title="No tips yet"
                  subtitle="Tips from supporters will appear here."
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryCard({ title, amount, prefix = "₹", icon, iconBg, loading }) {
  return (
    <div className="bg-surface border border-border rounded-2xl p-4 sm:p-5 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
      {/* Decorative corner */}
      <div className="absolute -top-6 -right-6 w-16 h-16 rounded-full bg-gray-50 group-hover:bg-gray-100 transition-colors pointer-events-none" />
      
      <div className="relative z-10">
        <div className={`w-8 h-8 rounded-lg ${iconBg} text-white flex items-center justify-center mb-3 shadow-sm`}>
          {icon}
        </div>
        <h3 className="text-xs font-medium text-text-secondary uppercase tracking-wide">{title}</h3>
        {loading ? (
          <Skeleton className="h-7 w-20 rounded-lg mt-1.5" />
        ) : (
          <div className="text-xl sm:text-2xl font-bold text-text-primary mt-1 tabular-nums">
            {prefix}{amount?.toLocaleString() || 0}
          </div>
        )}
      </div>
    </div>
  );
}

function EmptyState({ icon, title, subtitle }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-sm font-semibold text-text-primary">{title}</h3>
      <p className="text-xs text-text-secondary mt-1 max-w-[220px]">{subtitle}</p>
    </div>
  );
}

function formatRelativeTime(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffSec = Math.floor((now - date) / 1000);
  
  if (diffSec < 60) return 'now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 7) return `${diffDay}d`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
