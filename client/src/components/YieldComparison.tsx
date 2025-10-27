import { Card } from '@/components/ui/card';
import { TrendingUp, Target } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface YieldComparisonProps {
  current: number;
  possible: number;
  unit?: string;
}

export default function YieldComparison({ current, possible, unit = 'kg/acre' }: YieldComparisonProps) {
  const { t } = useTranslation();
  const difference = possible - current;
  const percentage = (current / possible) * 100;
  const isGood = percentage >= 75;

  return (
    <Card className="p-6 border border-border">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
          <Target className="w-5 h-5 text-primary" />
          {t('yourCropToday')}
        </h2>
        <span className="text-3xl font-bold text-primary">{Math.round(percentage)}%</span>
      </div>
      
      <div className="mb-6">
        <div className="w-full bg-muted rounded-lg h-3 overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <p className="text-sm text-muted-foreground mt-2">{t('grown')}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="border border-border rounded-lg p-4">
          <p className="text-xs font-medium text-muted-foreground mb-1 uppercase">{t('currentYield')}</p>
          <p className="text-2xl font-bold text-foreground">{current.toLocaleString()}</p>
          <p className="text-sm text-muted-foreground mt-1">{unit}</p>
        </div>
        <div className="border border-success/30 bg-success/5 rounded-lg p-4">
          <p className="text-xs font-medium text-muted-foreground mb-1 uppercase">{t('possibleYield')}</p>
          <p className="text-2xl font-bold text-success">{possible.toLocaleString()}</p>
          <p className="text-sm text-muted-foreground mt-1">{unit}</p>
        </div>
      </div>

      <div className="bg-muted/50 p-4 rounded-lg flex items-start gap-3 border border-border">
        <TrendingUp className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="text-base font-semibold text-foreground mb-1">
            {t('youCanGrowMore', { amount: difference.toLocaleString() })}
          </p>
          <p className="text-sm text-muted-foreground">
            {t('followOctavia')}
          </p>
        </div>
      </div>
    </Card>
  );
}
