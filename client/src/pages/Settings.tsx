import { useTranslation } from 'react-i18next';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { useLanguage } from '@/components/LanguageProvider';
import { useState } from 'react';
import { Phone, Video, MessageCircle, Edit } from 'lucide-react';

export default function Settings() {
  const { t } = useTranslation();
  const { language, setLanguage } = useLanguage();
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [whatsappMessages, setWhatsappMessages] = useState(true);
  const [weatherAlerts, setWeatherAlerts] = useState(true);
  const [priceAlerts, setPriceAlerts] = useState(true);

  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
    { code: 'mr', name: 'मराठी', flag: '🇮🇳' },
    { code: 'gu', name: 'ગુજરાતી', flag: '🇮🇳' },
  ];

  return (
    <div className="pb-24 space-y-6">
      <div className="px-6">
        <h1 className="text-3xl font-bold text-foreground mb-6">{t('settings')}</h1>

        <Card className="p-6 mb-6">
          <h2 className="text-2xl font-bold text-foreground mb-4">{t('language')}</h2>
          <div className="grid grid-cols-2 gap-4">
            {languages.map((lang) => (
              <Button
                key={lang.code}
                variant={language === lang.code ? 'default' : 'outline'}
                size="lg"
                className="text-xl h-auto py-6"
                onClick={() => setLanguage(lang.code as any)}
                data-testid={`language-${lang.code}`}
              >
                <span className="text-3xl mr-3">{lang.flag}</span>
                {lang.name}
              </Button>
            ))}
          </div>
        </Card>

        <Card className="p-6 mb-6">
          <h2 className="text-2xl font-bold text-foreground mb-4">{t('notifications')}</h2>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-lg text-foreground">{t('smsAlerts')}</span>
              <Switch
                checked={smsAlerts}
                onCheckedChange={setSmsAlerts}
                data-testid="switch-sms-alerts"
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-lg text-foreground">{t('whatsAppMessages')}</span>
              <Switch
                checked={whatsappMessages}
                onCheckedChange={setWhatsappMessages}
                data-testid="switch-whatsapp"
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-lg text-foreground">{t('weatherAlerts')}</span>
              <Switch
                checked={weatherAlerts}
                onCheckedChange={setWeatherAlerts}
                data-testid="switch-weather-alerts"
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-lg text-foreground">{t('priceAlerts')}</span>
              <Switch
                checked={priceAlerts}
                onCheckedChange={setPriceAlerts}
                data-testid="switch-price-alerts"
              />
            </div>
          </div>
        </Card>

        <Card className="p-6 mb-6">
          <h2 className="text-2xl font-bold text-foreground mb-4">{t('profile')}</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-lg text-muted-foreground">{t('name')}</span>
              <span className="text-xl font-bold text-foreground">Ramesh Kumar</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-lg text-muted-foreground">{t('phone')}</span>
              <span className="text-xl font-bold text-foreground">98XXXXXXXX</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-lg text-muted-foreground">{t('village')}</span>
              <span className="text-xl font-bold text-foreground">Kelwa</span>
            </div>
          </div>
          <Button
            className="w-full mt-6 text-xl"
            size="lg"
            variant="outline"
            data-testid="button-edit-profile"
            onClick={() => console.log('Edit details')}
          >
            <Edit className="w-5 h-5 mr-2" />
            {t('editDetails')}
          </Button>
        </Card>

        <Card className="p-6">
          <h2 className="text-2xl font-bold text-foreground mb-4">{t('helpAndSupport')}</h2>
          <div className="space-y-3">
            <Button
              className="w-full text-xl"
              size="lg"
              variant="outline"
              data-testid="button-call-support"
              onClick={() => console.log('Call support')}
            >
              <Phone className="w-5 h-5 mr-2" />
              {t('callSupport')}
            </Button>
            <Button
              className="w-full text-xl"
              size="lg"
              variant="outline"
              data-testid="button-watch-tutorial"
              onClick={() => console.log('Watch tutorial')}
            >
              <Video className="w-5 h-5 mr-2" />
              {t('watchTutorial')}
            </Button>
            <Button
              className="w-full text-xl"
              size="lg"
              variant="outline"
              data-testid="button-send-feedback"
              onClick={() => console.log('Send feedback')}
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              {t('sendFeedback')}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
