'use client';

import { useState, useEffect } from 'react';
import { authApi, UserResponse, ApiError } from './api';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

const USER_CACHE_KEY = 'tiketq_user_data';
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes in milliseconds

export function useUser() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Get cached user data from localStorage
  const getCachedUser = (): { user: User | null; isExpired: boolean } => {
    try {
      const cached = localStorage.getItem(USER_CACHE_KEY);
      if (!cached) return { user: null, isExpired: true };

      const { data, timestamp } = JSON.parse(cached);
      const isExpired = Date.now() - timestamp > CACHE_DURATION;
      
      return { user: data, isExpired };
    } catch (error) {
      console.error('Error reading cached user data:', error);
      return { user: null, isExpired: true };
    }
  };

  // Cache user data to localStorage
  const cacheUser = (userData: User) => {
    try {
      const cacheData = {
        data: userData,
        timestamp: Date.now()
      };
      localStorage.setItem(USER_CACHE_KEY, JSON.stringify(cacheData));
    } catch (error) {
      console.error('Error caching user data:', error);
    }
  };

  // Clear cached user data
  const clearUserCache = () => {
    try {
      localStorage.removeItem(USER_CACHE_KEY);
    } catch (error) {
      console.error('Error clearing user cache:', error);
    }
  };

  // Fetch user data from API
  const fetchUser = async () => {
    try {
      const userData: UserResponse = await authApi.getMe();
      
      // Transform API response to User interface
      const user: User = {
        id: userData.id,
        name: userData.email.split('@')[0], // Use email prefix as name for now
        email: userData.email,
        role: userData.role,
        avatar: undefined // No avatar in API response yet
      };

      setUser(user);
      cacheUser(user);
    } catch (error) {
      console.error('Failed to fetch user:', error);
      if (error instanceof ApiError && error.status === 401) {
        // User is not authenticated, clear cache
        clearUserCache();
      }
      setUser(null);
    }
  };

  // Refresh user data (force fetch from API)
  const refreshUser = async () => {
    setLoading(true);
    await fetchUser();
    setLoading(false);
  };

  useEffect(() => {
    const loadUser = async () => {
      // First, try to get cached data
      const { user: cachedUser, isExpired } = getCachedUser();
      
      if (cachedUser && !isExpired) {
        // Use cached data if it's still valid
        setUser(cachedUser);
        setLoading(false);
      } else {
        // Fetch fresh data if cache is expired or doesn't exist
        await fetchUser();
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  return { 
    user, 
    loading, 
    refreshUser, // Expose refresh function for manual updates
    clearUserCache // Expose clear function for logout
  };
}

// Export user cache utilities for use in logout
export const userCacheUtils = {
  clearUserCache: () => {
    try {
      localStorage.removeItem(USER_CACHE_KEY);
    } catch (error) {
      console.error('Error clearing user cache:', error);
    }
  }
};
