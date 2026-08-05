import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Search, Plus, Check, RefreshCw, Trash2, AlertCircle, ShoppingCart } from 'lucide-react';
import { format, addWeeks, subWeeks, startOfWeek, isSameWeek } from 'date-fns';
import { toast } from 'react-hot-toast';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { PageContainer } from '../../components/layout/PageContainer';
import { getGroceryList, generateGroceryList, refreshGroceryList, toggleGroceryItem, addManualGroceryItem, deleteGroceryItem } from '../../api/grocery';
import { useNavigate } from 'react-router-dom';

export function GroceryList() {
  const navigate = useNavigate();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [listData, setListData] = useState(null);
  const [isOutdated, setIsOutdated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('All'); // All, Remaining, Completed

  const [isAddingItem, setIsAddingItem] = useState(false);
  const [newItemName, setNewItemName] = useState('');
  const [newItemQuantity, setNewItemQuantity] = useState('');
  const [newItemUnit, setNewItemUnit] = useState('');

  // Week calculation matching Meal Planner
  const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 6);
  const isCurrentWeek = isSameWeek(new Date(), currentDate, { weekStartsOn: 1 });
  const dateStr = format(weekStart, 'yyyy-MM-dd');

  const fetchList = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await getGroceryList(dateStr);
      setListData(res.data.list);
      setIsOutdated(res.data.isOutdated);
    } catch (error) {
      toast.error('Failed to load grocery list');
    } finally {
      setIsLoading(false);
    }
  }, [dateStr]);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  const handlePreviousWeek = () => setCurrentDate(prev => subWeeks(prev, 1));
  const handleNextWeek = () => setCurrentDate(prev => addWeeks(prev, 1));
  const handleToday = () => setCurrentDate(new Date());

  const handleGenerate = async () => {
    try {
      setIsLoading(true);
      const res = await generateGroceryList(dateStr);
      setListData(res.data.list);
      setIsOutdated(res.data.isOutdated);
      toast.success('Grocery list generated!');
    } catch (error) {
      toast.error('Failed to generate grocery list');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = async () => {
    try {
      setIsLoading(true);
      const res = await refreshGroceryList(dateStr);
      setListData(res.data.list);
      setIsOutdated(res.data.isOutdated);
      toast.success('List synced with meal plan');
    } catch (error) {
      toast.error('Failed to refresh list');
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleItem = async (itemId, currentStatus) => {
    // Optimistic update
    setListData(prev => {
      const newItems = prev.items.map(item => 
        item._id === itemId ? { ...item, checked: !currentStatus } : item
      );
      return { ...prev, items: newItems };
    });

    try {
      await toggleGroceryItem(itemId, !currentStatus);
    } catch (error) {
      // Revert on failure
      setListData(prev => {
        const newItems = prev.items.map(item => 
          item._id === itemId ? { ...item, checked: currentStatus } : item
        );
        return { ...prev, items: newItems };
      });
      toast.error('Failed to update item');
    }
  };

  const handleDeleteItem = async (itemId) => {
    try {
      const res = await deleteGroceryItem(itemId);
      setListData(res.data.list);
    } catch (error) {
      toast.error('Failed to delete item');
    }
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!newItemName.trim()) return;

    try {
      const res = await addManualGroceryItem({
        weekStart: dateStr,
        name: newItemName.trim(),
        quantity: newItemQuantity ? Number(newItemQuantity) : null,
        unit: newItemUnit.trim()
      });
      setListData(res.data.list);
      setNewItemName('');
      setNewItemQuantity('');
      setNewItemUnit('');
      setIsAddingItem(false);
      toast.success('Item added');
    } catch (error) {
      toast.error('Failed to add item');
    }
  };

  const filteredItems = useMemo(() => {
    if (!listData || !listData.items) return [];
    
    return listData.items.filter(item => {
      // Search text
      if (searchQuery && !item.name.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      
      // Filter status
      if (filter === 'Remaining' && item.checked) return false;
      if (filter === 'Completed' && !item.checked) return false;
      
      return true;
    });
  }, [listData, searchQuery, filter]);

  // Group by category
  const categoriesMap = useMemo(() => {
    const map = {};
    filteredItems.forEach(item => {
      if (!map[item.category]) map[item.category] = [];
      map[item.category].push(item);
    });
    return map;
  }, [filteredItems]);

  const totalItems = listData?.items?.length || 0;
  const checkedItemsCount = listData?.items?.filter(i => i.checked).length || 0;
  const progressPercent = totalItems === 0 ? 0 : Math.round((checkedItemsCount / totalItems) * 100);

  return (
    <PageContainer grid={false} className="py-8 max-w-4xl mx-auto flex-1 min-h-0 overflow-y-auto no-scrollbar">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2 flex items-center gap-3">
            <ShoppingCart className="w-8 h-8 text-primary" />
            Grocery List
          </h1>
          <p className="text-text-secondary">Everything you need for your planned meals.</p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          {!isCurrentWeek && (
            <Button variant="outline" onClick={handleToday} className="w-full sm:w-auto">
              This Week
            </Button>
          )}
          
          <div className="flex items-center gap-2 bg-surface border border-border rounded-xl p-1 shadow-sm w-full sm:w-auto">
            <button
              onClick={handlePreviousWeek}
              className="p-2 text-text-secondary hover:text-primary hover:bg-primary/5 rounded-lg transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <div className="flex items-center gap-2 px-4 py-1 font-medium text-text-primary min-w-[180px] justify-center">
              <Calendar className="w-4 h-4 text-primary" />
              <span>
                {format(weekStart, 'MMM d')} - {format(weekEnd, 'MMM d, yyyy')}
              </span>
            </div>

            <button
              onClick={handleNextWeek}
              className="p-2 text-text-secondary hover:text-primary hover:bg-primary/5 rounded-lg transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-6">
          <div className="h-20 bg-gray-100 rounded-2xl shimmer w-full"></div>
          <div className="h-10 bg-gray-100 rounded-xl shimmer w-full max-w-md"></div>
          <div className="space-y-4 mt-8">
            <div className="h-8 bg-gray-100 rounded-lg shimmer w-1/4"></div>
            <div className="h-16 bg-gray-100 rounded-xl shimmer w-full"></div>
            <div className="h-16 bg-gray-100 rounded-xl shimmer w-full"></div>
          </div>
        </div>
      ) : !listData || listData.items.length === 0 ? (
        <div className="bg-surface border border-border rounded-3xl p-12 text-center flex flex-col items-center justify-center mt-8">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
            <ShoppingCart className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-text-primary mb-3">Your grocery list is empty</h2>
          <p className="text-text-secondary mb-8 max-w-md text-center">
            Plan some meals and Zymio will automatically build your shopping list, or generate it now if you already have meals planned.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button onClick={handleGenerate} variant="primary" className="px-8">
              Generate List from Meal Plan
            </Button>
            <Button onClick={() => navigate('/meal-planner')} variant="outline">
              Open Meal Planner
            </Button>
            <Button onClick={() => setIsAddingItem(true)} variant="outline">
              Add Manual Item
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          
          {/* Outdated Warning */}
          {isOutdated && (
            <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 animate-in fade-in">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-orange-500 shrink-0" />
                <p className="text-sm font-medium text-orange-800">
                  Your Meal Planner has been updated since you generated this list.
                </p>
              </div>
              <Button onClick={handleRefresh} variant="outline" className="border-orange-300 text-orange-700 hover:bg-orange-100 w-full sm:w-auto shrink-0">
                <RefreshCw className="w-4 h-4 mr-2" />
                Sync List
              </Button>
            </div>
          )}

          {/* Progress Bar */}
          <div className="bg-surface border border-border rounded-2xl p-5 shadow-sm">
            <div className="flex justify-between items-end mb-2">
              <span className="text-sm font-bold text-text-primary">
                {checkedItemsCount} of {totalItems} items collected
              </span>
              <span className="text-xl font-black text-primary">{progressPercent}%</span>
            </div>
            <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>

          {/* Toolbar */}
          <div className="flex flex-col lg:flex-row gap-4 justify-between items-center bg-surface border border-border rounded-2xl p-3 shadow-sm">
            
            <div className="flex bg-gray-100/80 p-1 rounded-xl w-full lg:w-auto">
              {['All', 'Remaining', 'Completed'].map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`flex-1 lg:flex-none px-4 py-1.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                    filter === f 
                      ? 'bg-white text-text-primary shadow-sm' 
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search items..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm"
                />
              </div>
              <Button onClick={() => setIsAddingItem(true)} variant="primary" className="whitespace-nowrap shrink-0">
                <Plus className="w-4 h-4 mr-2" />
                Add Item
              </Button>
            </div>
          </div>

          {/* Manual Add Form Inline */}
          {isAddingItem && (
            <form onSubmit={handleAddItem} className="bg-primary/5 border border-primary/20 rounded-2xl p-5 shadow-sm animate-in slide-in-from-top-4 duration-200">
              <h3 className="text-sm font-bold text-primary mb-4 flex items-center gap-2">
                <Plus className="w-4 h-4" /> Add Custom Grocery Item
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-6">
                  <Input 
                    placeholder="e.g., Bananas"
                    value={newItemName}
                    onChange={e => setNewItemName(e.target.value)}
                    required
                  />
                </div>
                <div className="sm:col-span-3">
                  <Input 
                    type="number"
                    placeholder="Qty (e.g., 6)"
                    value={newItemQuantity}
                    onChange={e => setNewItemQuantity(e.target.value)}
                  />
                </div>
                <div className="sm:col-span-3">
                  <Input 
                    placeholder="Unit (e.g., pieces)"
                    value={newItemUnit}
                    onChange={e => setNewItemUnit(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-4">
                <Button type="button" variant="outline" onClick={() => setIsAddingItem(false)}>Cancel</Button>
                <Button type="submit" variant="primary">Save Item</Button>
              </div>
            </form>
          )}

          {/* List Rendering */}
          <div className="space-y-6 pb-12">
            {Object.keys(categoriesMap).length === 0 ? (
              <div className="text-center py-12 text-text-secondary bg-surface border border-border rounded-2xl">
                No items match your filters.
              </div>
            ) : (
              Object.keys(categoriesMap).sort().map(category => (
                <div key={category} className="bg-surface border border-border rounded-2xl overflow-hidden shadow-sm">
                  <div className="bg-gray-50/80 border-b border-border px-5 py-3">
                    <h3 className="font-bold text-text-primary uppercase tracking-wider text-xs">{category}</h3>
                  </div>
                  <div className="divide-y divide-border">
                    {categoriesMap[category].map(item => (
                      <div 
                        key={item._id} 
                        className={`group flex items-center justify-between p-4 sm:px-5 transition-colors hover:bg-gray-50/50 cursor-pointer ${item.checked ? 'bg-gray-50/30' : ''}`}
                        onClick={() => handleToggleItem(item._id, item.checked)}
                      >
                        <div className="flex items-center gap-4">
                          <button 
                            className={`w-6 h-6 rounded-md border-2 flex items-center justify-center shrink-0 transition-colors ${
                              item.checked 
                                ? 'bg-primary border-primary text-white' 
                                : 'border-gray-300 bg-white group-hover:border-primary'
                            }`}
                          >
                            {item.checked && <Check className="w-4 h-4" />}
                          </button>
                          
                          <div>
                            <p className={`font-semibold text-[15px] transition-all ${
                              item.checked ? 'text-gray-400 line-through' : 'text-text-primary'
                            }`}>
                              {item.name.charAt(0).toUpperCase() + item.name.slice(1)}
                              {item.source === 'manual' && (
                                <span className="ml-2 inline-block px-1.5 py-0.5 rounded text-[10px] bg-gray-100 text-gray-500 uppercase tracking-wide no-underline align-middle">Manual</span>
                              )}
                            </p>
                            
                            {(item.quantity !== null || item.unit) && (
                              <p className={`text-sm mt-0.5 ${item.checked ? 'text-gray-400' : 'text-text-secondary'}`}>
                                {item.quantity === null ? 'As needed' : item.quantity} {item.unit}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Delete button (hidden by default, shows on hover/mobile) */}
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteItem(item._id);
                          }}
                          className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </PageContainer>
  );
}
