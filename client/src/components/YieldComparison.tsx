import { Card } from '@/components/ui/card';
import { TrendingUp, Smile, Frown } from 'lucide-react';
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
    <Card className="p-8">
      <h2 className="text-2xl font-bold text-foreground mb-6">{t('yourCropToday')}</h2>
      
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-medium text-foreground">{t('grown')}</span>
          <span className="text-3xl font-bold text-primary">{Math.round(percentage)}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-12 overflow-hidden relative">
          <div
            className="h-full bg-gradient-to-r from-primary to-primary/80 transition-all duration-500 flex items-center justify-end pr-4"
            style={{ width: `${percentage}%` }}
          >
            <span className="text-white font-bold text-lg">{Math.round(percentage)}%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-8">
        <div className="bg-urgent/10 p-6 rounded-lg border-2 border-urgent">
          <p className="text-sm font-medium text-muted-foreground mb-2">{t('currentYield')}</p>
          <p className="text-4xl font-bold text-urgent">{current.toLocaleString()}</p>
          <p className="text-lg text-muted-foreground mt-1">{unit}</p>
        </div>
        <div className="bg-success/10 p-6 rounded-lg border-2 border-success">
          <p className="text-sm font-medium text-muted-foreground mb-2">{t('possibleYield')}</p>
          <p className="text-4xl font-bold text-success">{possible.toLocaleString()}</p>
          <p className="text-lg text-muted-foreground mt-1">{unit}</p>
        </div>
      </div>

      <div className="bg-primary/5 p-6 rounded-lg flex items-center gap-4">
        {isGood ? (
          <Smile className="w-12 h-12 text-success flex-shrink-0" />
        ) : (
          <Frown className="w-12 h-12 text-important flex-shrink-0" />
        )}
        <div className="flex-1">
          <p className="text-2xl font-bold text-foreground flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-success" />
            {t('youCanGrowMore', { amount: difference.toLocaleString() })}
          </p>
        </div>
      </div>
    </Card>
  );
}
