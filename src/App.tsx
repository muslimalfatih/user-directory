import { UserCard } from '@/components/UserCard';
import { FilterPanel } from '@/components/FilterPanel';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { ErrorMessage } from '@/components/ErrorMessage';
import { useUsers } from '@/hooks/useUsers';
import { useUserFilters } from '@/hooks/useUsersFilter';

function App() {
  const { users, loading, error, refetch } = useUsers();
  const {
    filters,
    filteredUsers,
    updateSearchQuery,
    updateCityFilter,
    updateCompanyFilter,
    clearAllFilters,
    getCityOptions,
    getCompanyOptions
  } = useUserFilters(users);

  const noFiltersApplied = 
  !filters.searchQuery && 
  !filters.selectedCity && 
  !filters.selectedCompany;

  const displayUsers = noFiltersApplied ? users : filteredUsers;

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">
              User Directory
            </h1>
            <p className="text-muted-foreground">
              Loading user information...
            </p>
          </div>
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">
              User Directory
            </h1>
            <p className="text-muted-foreground">
              Something went wrong while loading users
            </p>
          </div>
          <ErrorMessage error={error} onRetry={refetch} />
        </div>
      </div>
    );
  }

  // Empty state (if no users returned from API)
  if (users.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">
              User Directory
            </h1>
            <p className="text-muted-foreground">
              No users available at the moment
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            User Directory
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our community of users. Search by name, filter by city or company, 
            and discover connections across different organizations.
          </p>
        </div>
        
        {/* Filter Panel */}
        <FilterPanel
          searchQuery={filters.searchQuery}
          selectedCity={filters.selectedCity}
          selectedCompany={filters.selectedCompany}
          onSearchChange={updateSearchQuery}
          onCityChange={updateCityFilter}
          onCompanyChange={updateCompanyFilter}
          onClearFilters={clearAllFilters}
          cityOptions={getCityOptions()}
          companyOptions={getCompanyOptions()}
          resultsCount={displayUsers.length}
          totalCount={users.length}
        />

        {/* Results */}
        {filters.searchQuery === '' && filters.selectedCity === '' && filters.selectedCompany === '' ? (
          // When no filters are applied, show all users
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {users.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        ) : (
          // When filters are applied, show filtered results or "no results" message
          filteredUsers.length === 0 ? (
            <div className="text-center py-16">
              <div className="max-w-md mx-auto space-y-4">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
                  <svg 
                    className="w-8 h-8 text-muted-foreground" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  No users found
                </h3>
                <p className="text-muted-foreground">
                  Try adjusting your search criteria or clearing the filters to see more results.
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredUsers.map((user) => (
                <UserCard key={user.id} user={user} />
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default App;
