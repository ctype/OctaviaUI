import { Card } from '@/components/ui/card';
import { TrendingUp, TrendingDown, IndianRupee } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface PriceCardProps {
  crop: string;
  price: number;
  trend: 'up' | 'down';
  change: number;
  isSmall?: boolean;
}

export default function PriceCard({ crop, price, trend, change, isSmall = false }: PriceCardProps) {
  const { t } = useTranslation();

  if (isSmall) {
    return (
      <Card className="p-6 hover-elevate">
        <p className="text-lg font-medium text-muted-foreground mb-2">{t('todaysPrice')}</p>
        <div className="flex items-baseline gap-2">
          <IndianRupee className="w-6 h-6 text-foreground" />
          <p className="text-3xl font-bold text-foreground">{price.toLocaleString()}</p>
          <span className="text-base text-muted-foreground">{t('perQuintal')}</span>
        </div>
        <div className="flex items-center gap-2 mt-2">
          {trend === 'up' ? (
            <TrendingUp className="w-5 h-5 text-success" />
          ) : (
            <TrendingDown className="w-5 h-5 text-urgent" />
          )}
          <span className={`text-base font-medium ${trend === 'up' ? 'text-success' : 'text-urgent'}`}>
            {trend === 'up' ? t('upBy') : t('downBy')} ₹{change}
          </span>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-8">
      <div className="mb-6">
        <p className="text-xl font-medium text-muted-foreground mb-2">{crop}</p>
        <div className="flex items-baseline gap-3">
          <IndianRupee className="w-10 h-10 text-foreground" />
          <p className="text-6xl font-bold text-foreground">{price.toLocaleString()}</p>
          <span className="text-2xl text-muted-foreground">{t('perQuintal')}</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {trend === 'up' ? (
          <div className="flex items-center gap-2 text-success">
            <TrendingUp className="w-8 h-8" />
            <span className="text-2xl font-bold">
              {t('upBy')} ₹{change}
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-urgent">
            <TrendingDown className="w-8 h-8" />
            <span className="text-2xl font-bold">
              {t('downBy')} ₹{change}
            </span>
          </div>
        )}
        <span className="text-lg text-muted-foreground">{t('fromLastWeek')}</span>
      </div>
    </Card>
  );
}
