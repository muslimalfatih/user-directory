export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };
  phone: string;
  website: string;
  company: {
    name: string;
  };
}

export interface FilterState {
  searchQuery: string;
  selectedCity: string;
  selectedCompany: string;
}

export interface ApiError {
  message: string;
  status?: number;
}

export interface UseUsersReturn {
  users: User[];
  loading: boolean;
  error: ApiError | null;
  refetch: () => Promise<void>;
}

export interface UseUserFiltersReturn {
  filters: FilterState;
  filteredUsers: User[];
  updateSearchQuery: (query: string) => void;
  updateCityFilter: (city: string) => void;
  updateCompanyFilter: (company: string) => void;
  clearAllFilters: () => void;
  getCityOptions: () => string[];
  getCompanyOptions: () => string[];
}
