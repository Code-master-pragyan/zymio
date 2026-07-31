import React, { useState, useEffect, useCallback, useRef } from "react";
import { Search as SearchIcon, X } from "lucide-react";
import toast from "react-hot-toast";
import { PageContainer } from "../../components/layout/PageContainer";
import { useDebounce } from "../../hooks/useDebounce";
import { searchUsers, toggleFollowUser } from "../../api/user";
import { UserCard } from "./components/UserCard";
import { SearchSkeleton } from "./components/SearchSkeleton";
import { SearchEmptyState } from "./components/SearchEmptyState";
import { SearchNoResult } from "./components/SearchNoResult";

export function Search() {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const inputRef = useRef(null);
  const abortControllerRef = useRef(null);

  const debouncedQuery = useDebounce(query, 450);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Fetch users when debounced query changes
  useEffect(() => {
    const fetchUsers = async () => {
      if (!debouncedQuery.trim()) {
        setUsers([]);
        setHasSearched(false);
        return;
      }

      // Cancel previous request
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      abortControllerRef.current = new AbortController();

      setLoading(true);
      try {
        const data = await searchUsers(debouncedQuery);
        setUsers(data);
        setHasSearched(true);
      } catch (error) {
        if (error.name !== 'CanceledError' && error.code !== 'ERR_CANCELED') {
          toast.error('Failed to search users');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [debouncedQuery]);

  const handleToggleFollow = useCallback(async (userId) => {
    const result = await toggleFollowUser(userId);
    return result;
  }, []);

  const handleClear = () => {
    setQuery("");
    setUsers([]);
    setHasSearched(false);
    inputRef.current?.focus();
  };

  // Determine which state to render
  const renderContent = () => {
    if (loading) {
      return <SearchSkeleton />;
    }

    if (!hasSearched && !query.trim()) {
      return <SearchEmptyState />;
    }

    if (hasSearched && users.length === 0) {
      return <SearchNoResult query={debouncedQuery} />;
    }

    return (
      <div className="flex flex-col gap-3 animate-in fade-in">
        <p className="text-sm text-text-secondary px-1 mb-1">
          {users.length} {users.length === 1 ? "result" : "results"} found
        </p>
        {users.map((user) => (
          <UserCard
            key={user._id}
            user={user}
            onToggleFollow={handleToggleFollow}
          />
        ))}
      </div>
    );
  };

  return (
    <PageContainer grid={false} className="py-8 max-w-2xl">
      <div className="flex flex-col gap-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-text-primary mb-1">Discover People</h1>
          <p className="text-sm text-text-secondary">Find and follow chefs, home cooks, and food lovers.</p>
        </div>

        {/* Search Bar */}
        <div className="relative flex items-center">
          <SearchIcon className="absolute left-4 h-5 w-5 text-text-secondary pointer-events-none" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search people..."
            className="flex h-12 w-full rounded-full border border-border bg-white pl-12 pr-12 py-2 text-sm text-text-primary outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
          {query && (
            <button
              onClick={handleClear}
              className="absolute right-4 p-1 text-text-secondary hover:text-text-primary transition-colors cursor-pointer rounded-full hover:bg-gray-100"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Results */}
        {renderContent()}
      </div>
    </PageContainer>
  );
}
