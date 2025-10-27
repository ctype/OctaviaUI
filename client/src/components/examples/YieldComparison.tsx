import YieldComparison from '../YieldComparison';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/lib/i18n';

export default function YieldComparisonExample() {
  return (
    <I18nextProvider i18n={i18n}>
      <div className="p-6 max-w-4xl">
        <YieldComparison current={1200} possible={1800} />
      </div>
    </I18nextProvider>
  );
}
