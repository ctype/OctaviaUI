import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Phone, TrendingUp, Sprout, BarChart3 } from 'lucide-react';
import { Link } from 'wouter';
import YieldComparison from '@/components/YieldComparison';
import TaskCard from '@/components/TaskCard';
import WeatherCard from '@/components/WeatherCard';
import PriceCard from '@/components/PriceCard';
import { Card } from '@/components/ui/card';
import AdvisoryModal from '@/components/AdvisoryModal';
import PhotoViewerModal from '@/components/PhotoViewerModal';
import VideoPlayerModal from '@/components/VideoPlayerModal';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const { t } = useTranslation();
  const { toast } = useToast();
  
  const [pestAdvisoryOpen, setPestAdvisoryOpen] = useState(false);
  const [irrigationAdvisoryOpen, setIrrigationAdvisoryOpen] = useState(false);
  const [fertilizerAdvisoryOpen, setFertilizerAdvisoryOpen] = useState(false);
  const [photoViewerOpen, setPhotoViewerOpen] = useState(false);
  const [videoPlayerOpen, setVideoPlayerOpen] = useState(false);
  
  const handleCallExpert = () => {
    toast({
      title: t('callingExpert'),
      description: t('connecting'),
      duration: 3000,
    });
  };
  
  const handleMarkDone = (taskName: string) => {
    toast({
      title: t('taskMarkedComplete'),
      description: `"${taskName}" ${t('completedSuccessfully')}`,
      duration: 3000,
    });
  };

  return (
    <div className="pb-24 space-y-6">
      <div className="px-6">
        <YieldComparison current={1200} possible={1800} />
      </div>

      <div className="space-y-4">
        <div className="px-6">
          <h2 className="text-xl font-semibold text-foreground border-l-4 border-primary pl-3">{t('whatToDoToday')}</h2>
        </div>
        
        <div className="px-6 space-y-4">
          <TaskCard
            title="URGENT: Spray for Aphid pests today"
            urgency="urgent"
            description="Aphid infestation detected - immediate action required"
            onSeePhoto={() => setPhotoViewerOpen(true)}
            onWatchVideo={() => setVideoPlayerOpen(true)}
            onMarkDone={() => {
              handleMarkDone("Spray for pests");
              setPestAdvisoryOpen(false);
            }}
            onSeeDetails={() => setPestAdvisoryOpen(true)}
          />

          <TaskCard
            title="Water field tomorrow morning (6-8 AM)"
            urgency="important"
            description="Soil moisture at 45% - needs irrigation"
            when="Tomorrow 6-8 AM"
            howMuch="2 hours pump time"
            onSeeDetails={() => setIrrigationAdvisoryOpen(true)}
            onMarkDone={() => handleMarkDone("Water field")}
          />

          <TaskCard
            title="Apply DAP fertilizer next Monday"
            urgency="plan-ahead"
            description="Phosphorus levels low - pod formation stage"
            when="Next Monday"
            howMuch="20 kg DAP per acre"
            onSeeDetails={() => setFertilizerAdvisoryOpen(true)}
            onHowMuch={() => setFertilizerAdvisoryOpen(true)}
            onRemindMe={() => toast({
              title: t('reminderSet'),
              description: t('remindMonday'),
              duration: 3000,
            })}
          />
        </div>
      </div>
      
      <AdvisoryModal
        isOpen={pestAdvisoryOpen}
        onClose={() => setPestAdvisoryOpen(false)}
        type="pest"
        title="Pest Control Advisory"
      />
      
      <AdvisoryModal
        isOpen={irrigationAdvisoryOpen}
        onClose={() => setIrrigationAdvisoryOpen(false)}
        type="irrigation"
        title="Irrigation Advisory"
      />
      
      <AdvisoryModal
        isOpen={fertilizerAdvisoryOpen}
        onClose={() => setFertilizerAdvisoryOpen(false)}
        type="fertilizer"
        title="Fertilizer Advisory"
      />
      
      <PhotoViewerModal
        isOpen={photoViewerOpen}
        onClose={() => setPhotoViewerOpen(false)}
        title="Aphid Infestation Photo"
        description="Reference image showing pest damage"
      />
      
      <VideoPlayerModal
        isOpen={videoPlayerOpen}
        onClose={() => setVideoPlayerOpen(false)}
        title="How to Spray Pesticide Safely"
        duration="2 min"
      />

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

        <Card className="p-6 border border-border hover-elevate cursor-pointer" onClick={handleCallExpert} data-testid="button-call-expert">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0">
              <Phone className="w-6 h-6 text-success" />
            </div>
            <div className="flex-1">
              <h3 className="text-base font-semibold text-foreground">{t('talkToExpert')}</h3>
              <p className="text-sm text-muted-foreground">Get instant guidance</p>
            </div>
          </div>
        </Card>
      </div>
      

      <div className="px-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link href="/farm">
          <Card className="p-5 border border-border hover-elevate cursor-pointer" data-testid="link-my-farm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Sprout className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-base font-semibold text-foreground">{t('myFarm')}</h3>
                <p className="text-sm text-muted-foreground truncate">Farm details & history</p>
              </div>
            </div>
          </Card>
        </Link>

        <Link href="/comparison">
          <Card className="p-5 border border-border hover-elevate cursor-pointer" data-testid="link-comparison">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <BarChart3 className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-base font-semibold text-foreground">{t('comparison')}</h3>
                <p className="text-sm text-muted-foreground truncate">Benchmarking analysis</p>
              </div>
            </div>
          </Card>
        </Link>
      </div>
    </div>
  );
}
