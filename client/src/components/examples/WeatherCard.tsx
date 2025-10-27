import WeatherCard from '../WeatherCard';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/lib/i18n';

export default function WeatherCardExample() {
  return (
    <I18nextProvider i18n={i18n}>
      <div className="p-6 space-y-6 max-w-4xl">
        <WeatherCard
          temperature={28}
          condition="sunny"
          rainChance={40}
          wind="Normal wind"
          advice="Good day for spraying pesticides in morning"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <WeatherCard
            temperature={30}
            condition="sunny"
            rainChance={0}
            isSmall
          />
          <WeatherCard
            temperature={27}
            condition="rainy"
            rainChance={80}
            isSmall
          />
        </div>
      </div>
    </I18nextProvider>
  );
}
