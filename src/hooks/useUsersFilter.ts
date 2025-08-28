import { useState, useMemo, useCallback } from 'react';
import type { User, FilterState, UseUserFiltersReturn } from '@/types/user';
import { useDebounce } from './useDebounce';

const DEBOUNCE_DELAY = 300;

export function useUserFilters(users: User[]): UseUserFiltersReturn {
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    selectedCity: '',
    selectedCompany: ''
  });

  const debouncedSearchQuery = useDebounce(filters.searchQuery, DEBOUNCE_DELAY);

  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      // Search filter
      const matchesSearch = debouncedSearchQuery === '' || 
        user.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase());
      
      // City filter
      const matchesCity = filters.selectedCity === '' || 
        user.address.city === filters.selectedCity;
      
      // Company filter
      const matchesCompany = filters.selectedCompany === '' || 
        user.company.name === filters.selectedCompany;

      return matchesSearch && matchesCity && matchesCompany;
    });
  }, [users, debouncedSearchQuery, filters.selectedCity, filters.selectedCompany]);

  // Memoized to prevent unnecessary re-renders
  const getCityOptions = useMemo(() => {
    return () => Array.from(new Set(users.map(user => user.address.city))).sort();
  }, [users]);

  const getCompanyOptions = useMemo(() => {
    return () => Array.from(new Set(users.map(user => user.company.name))).sort();
  }, [users]);

  const updateSearchQuery = useCallback((query: string) => {
    setFilters(prev => ({ ...prev, searchQuery: query }));
  }, []);

  const updateCityFilter = useCallback((city: string) => {
    setFilters(prev => ({ ...prev, selectedCity: city }));
  }, []);

  const updateCompanyFilter = useCallback((company: string) => {
    setFilters(prev => ({ ...prev, selectedCompany: company }));
  }, []);

  const clearAllFilters = useCallback(() => {
    setFilters({
      searchQuery: '',
      selectedCity: '',
      selectedCompany: ''
    });
  }, []);

  return {
    filters,
    filteredUsers,
    updateSearchQuery,
    updateCityFilter,
    updateCompanyFilter,
    clearAllFilters,
    getCityOptions,
    getCompanyOptions
  };
}
