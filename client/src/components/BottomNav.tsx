import { Home, ClipboardList, Cloud, IndianRupee, HelpCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'wouter';

export default function BottomNav() {
  const { t } = useTranslation();
  const [location] = useLocation();

  const navItems = [
    { icon: Home, label: t('home'), path: '/', testId: 'nav-home' },
    { icon: ClipboardList, label: t('tasks'), path: '/tasks', testId: 'nav-tasks' },
    { icon: Cloud, label: t('weather'), path: '/weather', testId: 'nav-weather' },
    { icon: IndianRupee, label: t('marketPrice'), path: '/price', testId: 'nav-price' },
    { icon: HelpCircle, label: t('help'), path: '/help', testId: 'nav-help' },
  ];

  return (
    <nav className="bg-card border-t border-card-border fixed bottom-0 left-0 right-0 z-50 shadow-lg">
      <div className="flex items-center justify-around p-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.path;
          
          return (
            <Link key={item.path} href={item.path}>
              <button
                data-testid={item.testId}
                className={`flex flex-col items-center gap-1 px-4 py-3 min-w-16 rounded-lg hover-elevate active-elevate-2 ${
                  isActive ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
                }`}
              >
                <Icon className="w-6 h-6" />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
