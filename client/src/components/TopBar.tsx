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
    <div className="bg-card border-b border-border sticky top-0 z-50 shadow-sm">
      <div className="flex items-center justify-between p-4 gap-4">
        <Link href="/">
          <div className="flex items-center gap-3 hover-elevate rounded px-2 py-1 cursor-pointer" data-testid="link-home-logo">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-primary tracking-tight">
                OCTAVIA
              </span>
              <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                {t('octaviaTagline')}
              </span>
            </div>
          </div>
        </Link>
        
        <div className="flex items-center gap-2 flex-1 min-w-0 justify-center">
          <div className="w-8 h-8 rounded-full bg-muted border border-border flex items-center justify-center flex-shrink-0">
            <User className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-semibold text-sm text-foreground truncate">{farmerName}</span>
            <div className="flex items-center gap-1 text-muted-foreground text-xs">
              <MapPin className="w-3 h-3 flex-shrink-0" />
              <span className="truncate">{location}</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="text-right hidden md:block">
            <span className="text-sm font-medium text-foreground">{farmDetails}</span>
          </div>
          <Link href="/settings">
            <Button variant="ghost" size="icon" data-testid="button-settings">
              <Settings className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
