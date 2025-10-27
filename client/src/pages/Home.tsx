import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Phone, TrendingUp, Sprout } from 'lucide-react';
import { Link } from 'wouter';
import YieldComparison from '@/components/YieldComparison';
import TaskCard from '@/components/TaskCard';
import WeatherCard from '@/components/WeatherCard';
import PriceCard from '@/components/PriceCard';
import { Card } from '@/components/ui/card';

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="pb-24 space-y-6">
      <YieldComparison current={1200} possible={1800} />

      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground px-6">{t('whatToDoToday')}</h2>
        
        <div className="px-6 space-y-4">
          <TaskCard
            title="⚠️ URGENT: Spray for pests today"
            urgency="urgent"
            onSeePhoto={() => console.log('See photo')}
            onWatchVideo={() => console.log('Watch video')}
            onMarkDone={() => console.log('Mark done')}
          />

          <TaskCard
            title="💧 Water your field tomorrow morning"
            urgency="important"
            onSeeDetails={() => console.log('See details')}
            onMarkDone={() => console.log('Mark done')}
          />

          <TaskCard
            title="🌱 Apply fertilizer next Monday"
            urgency="plan-ahead"
            onHowMuch={() => console.log('How much')}
            onRemindMe={() => console.log('Remind me')}
          />
        </div>
      </div>

      <div className="px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <WeatherCard
          temperature={28}
          condition="sunny"
          rainChance={40}
          isSmall
        />

        <PriceCard
          crop="Groundnut"
          price={5400}
          trend="up"
          change={100}
          isSmall
        />

        <div className="flex items-center justify-center">
          <Button
            className="bg-success text-success-foreground hover:bg-success/90 w-full h-full min-h-[120px] text-xl"
            size="lg"
            data-testid="button-call-expert"
            onClick={() => console.log('Call expert')}
          >
            <Phone className="w-8 h-8 mr-3" />
            {t('talkToExpert')}
          </Button>
        </div>
      </div>

      <div className="px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link href="/farm">
          <Card className="p-6 hover-elevate cursor-pointer" data-testid="link-my-farm">
            <div className="flex items-center gap-4">
              <Sprout className="w-12 h-12 text-primary" />
              <div>
                <h3 className="text-xl font-bold text-foreground">{t('myFarm')}</h3>
                <p className="text-base text-muted-foreground">View farm details and history</p>
              </div>
            </div>
          </Card>
        </Link>

        <Link href="/comparison">
          <Card className="p-6 hover-elevate cursor-pointer" data-testid="link-comparison">
            <div className="flex items-center gap-4">
              <TrendingUp className="w-12 h-12 text-primary" />
              <div>
                <h3 className="text-xl font-bold text-foreground">{t('comparison')}</h3>
                <p className="text-base text-muted-foreground">Compare with other farmers</p>
              </div>
            </div>
          </Card>
        </Link>
      </div>
    </div>
  );
}
