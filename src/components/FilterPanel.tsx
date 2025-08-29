import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Filter, X, Users } from 'lucide-react';

interface FilterPanelProps {
  searchQuery: string;
  selectedCity: string;
  selectedCompany: string;
  onSearchChange: (query: string) => void;
  onCityChange: (city: string) => void;
  onCompanyChange: (company: string) => void;
  onClearFilters: () => void;
  cityOptions: string[];
  companyOptions: string[];
  resultsCount: number;
  totalCount: number;
}

export function FilterPanel({
  searchQuery,
  selectedCity,
  selectedCompany,
  onSearchChange,
  onCityChange,
  onCompanyChange,
  onClearFilters,
  cityOptions,
  companyOptions,
  resultsCount,
  totalCount
}: FilterPanelProps) {
  const hasActiveFilters = searchQuery || selectedCity || selectedCompany;
  const isFiltered = resultsCount < totalCount;

  return (
    <Card className="mb-6 border-border/50">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-xl">
          <Filter className="h-5 w-5 text-primary" />
          Filter Users
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 h-10"
          />
        </div>
        
        {/* Filter Dropdowns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select value={selectedCity} onValueChange={onCityChange}>
            <SelectTrigger className="h-10">
              <SelectValue placeholder="All cities" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All cities</SelectItem>
              {cityOptions.map(city => (
                <SelectItem key={city} value={city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select value={selectedCompany} onValueChange={onCompanyChange}>
            <SelectTrigger className="h-10">
              <SelectValue placeholder="All companies" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All companies</SelectItem>
              {companyOptions.map(company => (
                <SelectItem key={company} value={company}>
                  <span className="truncate" title={company}>
                    {company}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        {/* Results Summary and Clear Button */}
        <div className="flex items-center justify-between pt-2 border-t border-border/50">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>
              {isFiltered ? (
                <>
                  Showing <span className="font-medium text-foreground">{resultsCount}</span> of{' '}
                  <span className="font-medium text-foreground">{totalCount}</span> users
                </>
              ) : (
                <>
                  Showing all <span className="font-medium text-foreground">{totalCount}</span> users
                </>
              )}
            </span>
          </div>
          
          {hasActiveFilters && (
            <Button 
              variant="outline" 
              size="sm" 
              onClick={onClearFilters}
              className="flex items-center gap-2 h-8 text-xs"
            >
              <X className="h-3 w-3" />
              Clear Filters
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
