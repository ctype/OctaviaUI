import { AlertTriangle, Camera, Video, Phone, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useTranslation } from 'react-i18next';

type UrgencyLevel = 'urgent' | 'important' | 'plan-ahead' | 'completed';

interface TaskCardProps {
  title: string;
  urgency: UrgencyLevel;
  description?: string;
  when?: string;
  howMuch?: string;
  why?: string;
  where?: string;
  price?: string;
  onSeePhoto?: () => void;
  onWatchVideo?: () => void;
  onCallHelp?: () => void;
  onGetDirections?: () => void;
  onMarkDone?: () => void;
  onSeeDetails?: () => void;
  onHowMuch?: () => void;
  onRemindMe?: () => void;
}

export default function TaskCard({
  title,
  urgency,
  description,
  when,
  howMuch,
  why,
  where,
  price,
  onSeePhoto,
  onWatchVideo,
  onCallHelp,
  onGetDirections,
  onMarkDone,
  onSeeDetails,
  onHowMuch,
  onRemindMe,
}: TaskCardProps) {
  const { t } = useTranslation();

  const urgencyConfig = {
    urgent: {
      bg: 'bg-urgent/10',
      border: 'border-l-8 border-l-urgent',
      icon: <AlertTriangle className="w-6 h-6 text-urgent" />,
      label: t('urgent'),
      labelColor: 'text-urgent',
    },
    important: {
      bg: 'bg-important/10',
      border: 'border-l-8 border-l-important',
      icon: <AlertTriangle className="w-6 h-6 text-important" />,
      label: '',
      labelColor: 'text-important',
    },
    'plan-ahead': {
      bg: 'bg-plan-ahead/10',
      border: 'border-l-8 border-l-plan-ahead',
      icon: <AlertTriangle className="w-6 h-6 text-plan-ahead" />,
      label: '',
      labelColor: 'text-plan-ahead',
    },
    completed: {
      bg: 'bg-muted',
      border: 'border-l-8 border-l-muted',
      icon: <CheckCircle2 className="w-6 h-6 text-success" />,
      label: t('done'),
      labelColor: 'text-muted-foreground',
    },
  };

  const config = urgencyConfig[urgency];

  return (
    <Card className={`p-6 ${config.bg} ${config.border} ${urgency === 'completed' ? 'opacity-60' : ''}`}>
      <div className="flex items-start gap-4 mb-4">
        {config.icon}
        <div className="flex-1">
          {config.label && (
            <span className={`text-sm font-bold ${config.labelColor} mb-1 block`}>
              {config.label}
            </span>
          )}
          <h3 className="text-xl font-semibold text-foreground mb-2">{title}</h3>
          {description && <p className="text-base text-muted-foreground mb-2">{description}</p>}
          {when && (
            <p className="text-lg text-foreground mb-1">
              <span className="font-medium">When:</span> {when}
            </p>
          )}
          {howMuch && (
            <p className="text-lg text-foreground mb-1">
              <span className="font-medium">How much:</span> {howMuch}
            </p>
          )}
          {why && (
            <p className="text-lg text-foreground mb-1">
              <span className="font-medium">Why:</span> {why}
            </p>
          )}
          {where && (
            <p className="text-lg text-foreground mb-1">
              <span className="font-medium">Where:</span> {where}
            </p>
          )}
          {price && (
            <p className="text-lg text-foreground mb-1">
              <span className="font-medium">Price:</span> {price}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        {onSeePhoto && (
          <Button
            onClick={onSeePhoto}
            variant="outline"
            size="lg"
            className="text-lg"
            data-testid="button-see-photo"
          >
            <Camera className="w-5 h-5 mr-2" />
            {t('seePhoto')}
          </Button>
        )}
        {onWatchVideo && (
          <Button
            onClick={onWatchVideo}
            variant="outline"
            size="lg"
            className="text-lg"
            data-testid="button-watch-video"
          >
            <Video className="w-5 h-5 mr-2" />
            {t('watchVideo')}
          </Button>
        )}
        {onCallHelp && (
          <Button
            onClick={onCallHelp}
            variant="outline"
            size="lg"
            className="text-lg"
            data-testid="button-call-help"
          >
            <Phone className="w-5 h-5 mr-2" />
            {t('callForHelp')}
          </Button>
        )}
        {onSeeDetails && (
          <Button
            onClick={onSeeDetails}
            variant="outline"
            size="lg"
            className="text-lg"
            data-testid="button-see-details"
          >
            {t('seeDetails')}
          </Button>
        )}
        {onHowMuch && (
          <Button
            onClick={onHowMuch}
            variant="outline"
            size="lg"
            className="text-lg"
            data-testid="button-how-much"
          >
            {t('howMuch')}
          </Button>
        )}
        {onRemindMe && (
          <Button
            onClick={onRemindMe}
            variant="outline"
            size="lg"
            className="text-lg"
            data-testid="button-remind-me"
          >
            {t('remindMe')}
          </Button>
        )}
        {onGetDirections && (
          <Button
            onClick={onGetDirections}
            variant="outline"
            size="lg"
            className="text-lg"
            data-testid="button-get-directions"
          >
            {t('getDirections')}
          </Button>
        )}
        {onMarkDone && urgency !== 'completed' && (
          <Button
            onClick={onMarkDone}
            className="bg-success text-success-foreground hover:bg-success/90 text-lg flex-1 min-w-[200px]"
            size="lg"
            data-testid="button-mark-done"
          >
            <CheckCircle2 className="w-5 h-5 mr-2" />
            {t('markAsDone')}
          </Button>
        )}
      </div>
    </Card>
  );
}
