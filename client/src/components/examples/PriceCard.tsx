import PriceCard from '../PriceCard';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/lib/i18n';

export default function PriceCardExample() {
  return (
    <I18nextProvider i18n={i18n}>
      <div className="p-6 space-y-6 max-w-4xl">
        <PriceCard
          crop="Groundnut"
          price={5400}
          trend="up"
          change={100}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <PriceCard
            crop="Groundnut"
            price={5400}
            trend="up"
            change={100}
            isSmall
          />
          <PriceCard
            crop="Wheat"
            price={2050}
            trend="down"
            change={50}
            isSmall
          />
        </div>
      </div>
    </I18nextProvider>
  );
}
