import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import TaskCard from '@/components/TaskCard';
import { Button } from '@/components/ui/button';

export default function Tasks() {
  const { t } = useTranslation();
  const [showCompleted, setShowCompleted] = useState(false);

  return (
    <div className="pb-24 space-y-6">
      <div className="px-6">
        <h1 className="text-3xl font-bold text-foreground mb-6">{t('yourWorkThisWeek')}</h1>

        <div className="flex gap-4 mb-6">
          <Button
            variant={!showCompleted ? 'default' : 'outline'}
            size="lg"
            onClick={() => setShowCompleted(false)}
            data-testid="button-pending-tasks"
          >
            {t('pendingTasks')}
          </Button>
          <Button
            variant={showCompleted ? 'default' : 'outline'}
            size="lg"
            onClick={() => setShowCompleted(true)}
            data-testid="button-completed-tasks"
          >
            {t('completedTasks')}
          </Button>
        </div>

        {!showCompleted ? (
          <div className="space-y-6">
            <TaskCard
              title="⚠️ Spray for insects NOW"
              urgency="urgent"
              description="Photo of the pest/disease"
              onSeePhoto={() => console.log('See photo')}
              onWatchVideo={() => console.log('Watch 2-min video')}
              onCallHelp={() => console.log('Call for help')}
              onMarkDone={() => console.log('Mark done')}
            />

            <TaskCard
              title="💧 Give water on Thursday"
              urgency="important"
              when="Morning 6-8 AM"
              howMuch="Run pump for 2 hours"
              why="Plants need water, no rain expected"
              onMarkDone={() => console.log('Mark done')}
            />

            <TaskCard
              title="🌱 Buy fertilizer by next Monday"
              urgency="plan-ahead"
              description="20 kg DAP"
              where="Nearest dealer: Ram Traders (2 km)"
              price="₹1,200"
              onGetDirections={() => console.log('Get directions')}
              onMarkDone={() => console.log('Mark done')}
            />
          </div>
        ) : (
          <div className="space-y-6">
            <TaskCard
              title="✅ Applied fertilizer on Monday"
              urgency="completed"
            />
            <TaskCard
              title="✅ Watered field on Tuesday"
              urgency="completed"
            />
            <TaskCard
              title="✅ Checked for pests on Sunday"
              urgency="completed"
            />
          </div>
        )}
      </div>
    </div>
  );
}
