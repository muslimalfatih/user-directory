import { useState, useEffect, useCallback } from 'react';
import type { User, ApiError, UseUsersReturn } from '@/types/user';

const API_URL = import.meta.env.VITE_API_URL;

export function useUsers(): UseUsersReturn {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<ApiError | null>(null);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(API_URL);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch users: ${response.status} ${response.statusText}`);
      }
      
      const data: User[] = await response.json();
      
      if (!Array.isArray(data)) {
        throw new Error('Invalid API response');
      }
      
      setUsers(data);
    } catch (err) {
      const errorMessage = err instanceof Error 
        ? err.message 
        : 'An unexpected error occurred while fetching users';
      
      setError({ 
        message: errorMessage,
        status: err instanceof Error && 'status' in err 
          ? (err as { status?: number }).status 
          : undefined
      });
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return {
    users,
    loading,
    error,
    refetch: fetchUsers
  };
}
