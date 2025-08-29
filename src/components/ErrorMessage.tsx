import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { AlertCircle, RefreshCw, Wifi, WifiOff } from 'lucide-react';
import type { ApiError } from '@/types/user';

interface ErrorMessageProps {
  error: ApiError;
  onRetry: () => void;
}

export function ErrorMessage({ error, onRetry }: ErrorMessageProps) {
  const isNetworkError = error.message.toLowerCase().includes('fetch') || 
                        error.message.toLowerCase().includes('network');
  
  return (
    <div className="flex justify-center items-center min-h-[400px]">
      <Alert variant="destructive" className="max-w-md">
        <div className="flex items-center gap-2">
          {isNetworkError ? <WifiOff className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
          <AlertTitle>
            {isNetworkError ? 'Connection Error' : 'Error Loading Users'}
          </AlertTitle>
        </div>
        
        <AlertDescription className="mt-2 space-y-3">
          <p>{error.message}</p>
          
          {error.status && (
            <p className="text-xs opacity-80">
              Status Code: {error.status}
            </p>
          )}
          
          <div className="flex flex-col sm:flex-row gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onRetry}
              className="flex items-center gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              Try Again
            </Button>
            
            {isNetworkError && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => window.location.reload()}
                className="flex items-center gap-2"
              >
                <Wifi className="h-4 w-4" />
                Reload Page
              </Button>
            )}
          </div>
        </AlertDescription>
      </Alert>
    </div>
  );
}
