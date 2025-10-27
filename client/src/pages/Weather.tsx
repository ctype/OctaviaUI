import { useTranslation } from 'react-i18next';
import WeatherCard from '@/components/WeatherCard';
import { Card } from '@/components/ui/card';
import { Sun, Cloud, CloudRain } from 'lucide-react';

export default function Weather() {
  const { t } = useTranslation();

  const weekForecast = [
    { day: 'Tomorrow', icon: 'sunny', temp: 30, rain: false },
    { day: 'Wednesday', icon: 'cloudy', temp: 29, rain: false },
    { day: 'Thursday', icon: 'rainy', temp: 27, rain: true, heavy: true },
    { day: 'Friday', icon: 'rainy', temp: 26, rain: true },
    { day: 'Saturday', icon: 'sunny', temp: 28, rain: false },
    { day: 'Sunday', icon: 'sunny', temp: 29, rain: false },
    { day: 'Monday', icon: 'cloudy', temp: 28, rain: false },
  ];

  return (
    <div className="pb-24 space-y-6">
      <div className="px-6">
        <WeatherCard
          temperature={28}
          condition="sunny"
          rainChance={40}
          wind={t('normalWind')}
          advice={t('goodDay')}
        />
      </div>

      <div className="px-6">
        <h2 className="text-2xl font-bold text-foreground mb-4">{t('next7Days')}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {weekForecast.map((day, idx) => (
            <Card key={idx} className="p-4 text-center hover-elevate" data-testid={`weather-day-${idx}`}>
              <p className="text-base font-medium text-foreground mb-2">{day.day}</p>
              <div className="flex justify-center mb-2">
                {day.icon === 'sunny' && <Sun className="w-12 h-12 text-important" />}
                {day.icon === 'cloudy' && <Cloud className="w-12 h-12 text-muted-foreground" />}
                {day.icon === 'rainy' && <CloudRain className="w-12 h-12 text-primary" />}
              </div>
              <p className="text-2xl font-bold text-foreground mb-1">{day.temp}{t('degrees')}</p>
              <p className="text-sm text-muted-foreground">
                {day.rain ? (day.heavy ? t('heavyRain') : t('lightRain')) : t('noRain')}
              </p>
            </Card>
          ))}
        </div>
      </div>

      <div className="px-6">
        <Card className="p-6 bg-urgent/10 border-2 border-urgent">
          <p className="text-xl font-bold text-urgent flex items-center gap-3">
            <span className="text-3xl">⚠️</span>
            {t('weatherAlert')}: Heavy rain expected Thursday - {t('dontSpray')}
          </p>
        </Card>
      </div>
    </div>
  );
}
