'use client';

import { useState, useEffect } from 'react';

interface User {
  name: string;
  email: string;
  avatar?: string;
}

export function useUser() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Replace with actual API call to get user info
    // For now, we'll use the default credentials from the instructions
    const fetchUser = async () => {
      try {
        // This would be an actual API call in production
        // await fetch('/api/auth/me')
        
        // Using default user data for now
        setUser({
          name: 'John Doe',
          email: 'johndoe@example.com',
          avatar: undefined // No avatar for now
        });
      } catch (error) {
        console.error('Failed to fetch user:', error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  return { user, loading };
}
