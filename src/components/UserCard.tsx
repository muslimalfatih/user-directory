import type { User } from '@/types/user';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Mail, Phone, Globe, MapPin, Building } from 'lucide-react';

interface UserCardProps {
  user: User;
}

export function UserCard({ user }: UserCardProps) {
  const formatWebsite = (website: string) => {
    return website.startsWith('http') ? website : `https://${website}`;
  };

  return (
    <Card className="h-full hover:shadow-lg transition-all duration-200 border-border/50 hover:border-border">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg font-semibold text-foreground truncate">
            {user.name}
          </CardTitle>
          <Badge variant="secondary" className="text-xs font-medium ml-2 flex-shrink-0">
            @{user.username}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3 pt-0">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Mail className="h-4 w-4 flex-shrink-0 text-primary/70" />
          <span className="truncate">{user.email}</span>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Phone className="h-4 w-4 flex-shrink-0 text-primary/70" />
          <span className="truncate">{user.phone}</span>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Globe className="h-4 w-4 flex-shrink-0 text-primary/70" />
          <a 
            href={formatWebsite(user.website)}
            target="_blank"
            rel="noopener noreferrer"
            className="truncate hover:text-primary transition-colors duration-200 hover:underline"
          >
            {user.website}
          </a>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 flex-shrink-0 text-primary/70" />
          <span className="truncate">{user.address.city}</span>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Building className="h-4 w-4 flex-shrink-0 text-primary/70" />
          <span className="truncate" title={user.company.name}>
            {user.company.name}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
