import { useTranslation } from 'react-i18next';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Edit, Star } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function MyFarm() {
  const { t } = useTranslation();

  const yieldData = [
    { name: t('lastSeason'), value: 1100 },
    { name: t('thisSeasonTarget'), value: 1800 },
    { name: t('bestFarmersNearby'), value: 2200 },
  ];

  return (
    <div className="pb-24 space-y-6">
      <div className="px-6">
        <h1 className="text-3xl font-bold text-foreground mb-6">{t('myFarm')}</h1>

        <Card className="p-6">
          <h2 className="text-2xl font-bold text-foreground mb-4">{t('farmDetails')}</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-lg text-muted-foreground">{t('farmSize')}</span>
              <span className="text-xl font-bold text-foreground">2 {t('acres')}</span>
            </div>
            <div className="flex justify-between items-start">
              <span className="text-lg text-muted-foreground">{t('soilType')}</span>
              <div className="text-right">
                <p className="text-xl font-bold text-foreground">Clay Loam</p>
                <p className="text-base text-muted-foreground">({t('good')} for groundnut)</p>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-lg text-muted-foreground">{t('lastSoilTest')}</span>
              <span className="text-xl font-bold text-foreground">January 2025</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-lg text-muted-foreground">{t('soilHealth')}</span>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-6 h-6 ${star <= 3 ? 'fill-important text-important' : 'text-muted'}`}
                  />
                ))}
                <span className="text-xl font-bold text-foreground ml-2">{t('good')}</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div className="px-6">
        <Card className="p-6">
          <h2 className="text-2xl font-bold text-foreground mb-4">{t('whatsGrowing')}</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-lg text-muted-foreground">{t('currentCrop')}</span>
              <span className="text-xl font-bold text-foreground">Groundnut</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-lg text-muted-foreground">{t('sowingDate')}</span>
              <span className="text-xl font-bold text-foreground">July 15, 2025</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-lg text-muted-foreground">{t('expectedHarvest')}</span>
              <span className="text-xl font-bold text-foreground">November 2025</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-lg text-muted-foreground">{t('daysRemaining')}</span>
              <span className="text-2xl font-bold text-primary">45 days</span>
            </div>
          </div>
        </Card>
      </div>

      <div className="px-6">
        <Card className="p-6">
          <h2 className="text-2xl font-bold text-foreground mb-4">{t('yourYieldHistory')}</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={yieldData}>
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
        <Button
          className="w-full text-xl"
          size="lg"
          data-testid="button-update-farm"
          onClick={() => console.log('Update farm details')}
        >
          <Edit className="w-6 h-6 mr-2" />
          {t('updateFarmDetails')}
        </Button>
      </div>
    </div>
  );
}
