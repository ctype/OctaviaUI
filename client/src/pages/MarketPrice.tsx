import { useTranslation } from 'react-i18next';
import PriceCard from '@/components/PriceCard';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Navigation, TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function MarketPrice() {
  const { t } = useTranslation();

  const priceData = [
    { date: '1 Oct', price: 4800 },
    { date: '5 Oct', price: 4900 },
    { date: '10 Oct', price: 5100 },
    { date: '15 Oct', price: 5200 },
    { date: '20 Oct', price: 5300 },
    { date: '25 Oct', price: 5400 },
  ];

  return (
    <div className="pb-24 space-y-6">
      <div className="px-6">
        <PriceCard
          crop={t('crop') + ': Groundnut'}
          price={5400}
          trend="up"
          change={100}
        />
      </div>

      <div className="px-6">
        <Card className="p-6">
          <h3 className="text-xl font-bold text-foreground mb-4">Last 30 Days</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={priceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="price" stroke="hsl(var(--primary))" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="px-6">
        <Card className="p-6">
          <h3 className="text-xl font-bold text-foreground mb-4">{t('whereToSell')}</h3>
          <div className="space-y-4">
            <div>
              <p className="text-lg font-medium text-foreground">{t('nearestMandi')}</p>
              <p className="text-2xl font-bold text-primary">Palghar APMC (8 km)</p>
              <Button
                className="mt-3"
                variant="outline"
                size="lg"
                data-testid="button-get-directions"
                onClick={() => console.log('Get directions')}
              >
                <Navigation className="w-5 h-5 mr-2" />
                {t('getDirections')}
              </Button>
            </div>
            <div className="border-t pt-4">
              <p className="text-lg font-medium text-foreground">{t('msp')}</p>
              <p className="text-2xl font-bold text-success">₹5,550 {t('perQuintal')}</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="px-6">
        <Card className="p-6">
          <h3 className="text-xl font-bold text-foreground mb-4">{t('priceComparison')}</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-lg text-foreground">{t('lastWeek')}</span>
              <span className="text-xl font-bold text-foreground">₹5,300</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-lg text-foreground">{t('lastMonth')}</span>
              <span className="text-xl font-bold text-foreground">₹5,100</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-lg text-foreground">{t('lastYear')}</span>
              <span className="text-xl font-bold text-foreground">₹4,800</span>
            </div>
          </div>
        </Card>
      </div>

      <div className="px-6">
        <Card className="p-6 bg-success/10 border-2 border-success">
          <p className="text-xl font-bold text-success flex items-center gap-3">
            <TrendingUp className="w-8 h-8" />
            {t('goodTimeToSell')}
          </p>
        </Card>
      </div>
    </div>
  );
}
