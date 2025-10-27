import TaskCard from '../TaskCard';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/lib/i18n';

export default function TaskCardExample() {
  return (
    <I18nextProvider i18n={i18n}>
      <div className="p-6 space-y-6 max-w-4xl">
        <TaskCard
          title="Spray for pests today"
          urgency="urgent"
          onSeePhoto={() => console.log('See photo')}
          onWatchVideo={() => console.log('Watch video')}
          onMarkDone={() => console.log('Mark done')}
        />
        <TaskCard
          title="Give water on Thursday"
          urgency="important"
          when="Morning 6-8 AM"
          howMuch="Run pump for 2 hours"
          why="Plants need water, no rain expected"
          onMarkDone={() => console.log('Mark done')}
        />
        <TaskCard
          title="Buy fertilizer by next Monday"
          urgency="plan-ahead"
          description="20 kg DAP"
          where="Ram Traders (2 km)"
          price="₹1,200"
          onGetDirections={() => console.log('Get directions')}
          onMarkDone={() => console.log('Mark done')}
        />
        <TaskCard
          title="Applied fertilizer on Monday"
          urgency="completed"
        />
      </div>
    </I18nextProvider>
  );
}
