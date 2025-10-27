import BottomNav from '../BottomNav';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/lib/i18n';

export default function BottomNavExample() {
  return (
    <I18nextProvider i18n={i18n}>
      <div className="h-screen flex flex-col">
        <div className="flex-1" />
        <BottomNav />
      </div>
    </I18nextProvider>
  );
}
