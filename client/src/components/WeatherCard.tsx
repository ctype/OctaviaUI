import { Card } from '@/components/ui/card';
import { CloudRain, Cloud, Sun, Wind, Droplets } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface WeatherCardProps {
  temperature: number;
  condition: 'sunny' | 'cloudy' | 'rainy';
  rainChance?: number;
  wind?: string;
  advice?: string;
  isSmall?: boolean;
}

export default function WeatherCard({
  temperature,
  condition,
  rainChance,
  wind,
  advice,
  isSmall = false,
}: WeatherCardProps) {
  const { t } = useTranslation();

  const weatherIcons = {
    sunny: <Sun className={`${isSmall ? 'w-12 h-12' : 'w-20 h-20'} text-important`} />,
    cloudy: <Cloud className={`${isSmall ? 'w-12 h-12' : 'w-20 h-20'} text-muted-foreground`} />,
    rainy: <CloudRain className={`${isSmall ? 'w-12 h-12' : 'w-20 h-20'} text-primary`} />,
  };

  if (isSmall) {
    return (
      <Card className="p-6 hover-elevate">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-medium text-muted-foreground mb-2">{t('weatherToday')}</p>
            <p className="text-3xl font-bold text-foreground">{temperature}{t('degrees')}</p>
          </div>
          {weatherIcons[condition]}
        </div>
        {rainChance !== undefined && rainChance > 0 && (
          <p className="text-base text-muted-foreground mt-3">
            {rainChance}% {t('chanceOfRain')}
          </p>
        )}
      </Card>
    );
  }

  return (
    <Card className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">{t('todayWeather')}</h2>
          <p className="text-6xl font-bold text-foreground">{temperature}{t('degrees')}</p>
        </div>
        {weatherIcons[condition]}
      </div>

      <div className="space-y-4">
        {rainChance !== undefined && (
          <div className="flex items-center gap-3 text-lg">
            <Droplets className="w-6 h-6 text-primary" />
            <span className="text-foreground">
              {rainChance}% {t('chanceOfRain')}
            </span>
          </div>
        )}
        {wind && (
          <div className="flex items-center gap-3 text-lg">
            <Wind className="w-6 h-6 text-muted-foreground" />
            <span className="text-foreground">{wind}</span>
          </div>
        )}
      </div>

      {advice && (
        <div className="mt-6 p-4 bg-success/10 border-2 border-success rounded-lg">
          <p className="text-lg font-medium text-success flex items-center gap-2">
            <span className="text-2xl">✅</span>
            {advice}
          </p>
        </div>
      )}
    </Card>
  );
}
