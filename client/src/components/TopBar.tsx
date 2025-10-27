import { MapPin, User, Settings } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';

interface TopBarProps {
  farmerName: string;
  location: string;
  farmDetails: string;
}

export default function TopBar({ farmerName, location, farmDetails }: TopBarProps) {
  const { t } = useTranslation();

  return (
    <div className="bg-card border-b border-card-border sticky top-0 z-50 shadow-sm">
      <div className="flex items-center justify-between p-4 gap-4">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
            <User className="w-6 h-6 text-primary-foreground" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-semibold text-lg text-foreground truncate">{farmerName}</span>
            <div className="flex items-center gap-1 text-muted-foreground text-sm">
              <MapPin className="w-3 h-3 flex-shrink-0" />
              <span className="truncate">{location}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <span className="text-sm font-medium text-foreground">{farmDetails}</span>
          </div>
          <Link href="/settings">
            <Button variant="ghost" size="icon" data-testid="button-settings">
              <Settings className="w-6 h-6" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
