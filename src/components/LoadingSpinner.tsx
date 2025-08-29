import { Card, CardContent, CardHeader } from '@/components/ui/card';

export function LoadingSpinner() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, index) => (
        <Card key={index} className="h-full border-border/50">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="animate-pulse">
                <div className="h-6 bg-muted rounded w-32 mb-2"></div>
                <div className="h-5 bg-muted rounded w-20"></div>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-3 pt-0">
            {Array.from({ length: 5 }).map((_, itemIndex) => (
              <div key={itemIndex} className="flex items-center gap-2 animate-pulse">
                <div className="h-4 w-4 bg-muted rounded flex-shrink-0"></div>
                <div className={`h-4 bg-muted rounded ${
                  itemIndex === 0 ? 'w-40' : 
                  itemIndex === 1 ? 'w-32' : 
                  itemIndex === 2 ? 'w-28' : 
                  itemIndex === 3 ? 'w-24' : 'w-36'
                }`}></div>
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
