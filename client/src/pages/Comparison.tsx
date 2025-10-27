import { useTranslation } from 'react-i18next';
import { Card } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Comparison() {
  const { t } = useTranslation();

  const comparisonData = [
    { name: t('yourYield'), value: 1200 },
    { name: t('neighborAverage'), value: 1500 },
    { name: t('districtBest'), value: 2200 },
    { name: t('nationalAverage'), value: 1400 },
  ];

  const improvements = [
    { icon: '💧', text: t('betterIrrigation'), amount: 300 },
    { icon: '🌱', text: t('betterSeeds'), amount: 200 },
    { icon: '🛡️', text: t('pestControl'), amount: 100 },
  ];

  return (
    <div className="pb-24 space-y-6">
      <div className="px-6">
        <h1 className="text-3xl font-bold text-foreground mb-6">{t('yourFarmVsOthers')}</h1>

        <Card className="p-6">
          <h2 className="text-2xl font-bold text-foreground mb-6">Yield Comparison ({t('kg')}/{t('acres')})</h2>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={comparisonData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="hsl(var(--primary))" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="px-6">
        <Card className="p-6">
          <h2 className="text-2xl font-bold text-foreground mb-6">{t('whatCanYouImprove')}</h2>
          <div className="space-y-4">
            {improvements.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-4 bg-primary/5 rounded-lg border-2 border-primary/20"
                data-testid={`improvement-${idx}`}
              >
                <div className="flex items-center gap-4">
                  <span className="text-4xl">{item.icon}</span>
                  <span className="text-lg font-medium text-foreground">{item.text}</span>
                </div>
                <span className="text-2xl font-bold text-success">+{item.amount} {t('kg')}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
