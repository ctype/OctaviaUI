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
      borderColor: 'border-urgent',
      labelColor: 'text-urgent',
      label: t('urgent'),
    },
    important: {
      borderColor: 'border-important',
      labelColor: 'text-important',
      label: '',
    },
    'plan-ahead': {
      borderColor: 'border-plan-ahead',
      labelColor: 'text-plan-ahead',
      label: '',
    },
    completed: {
      borderColor: 'border-muted',
      labelColor: 'text-muted-foreground',
      label: t('done'),
    },
  };

  const config = urgencyConfig[urgency];

  return (
    <Card className={`p-5 border-l-4 ${config.borderColor} ${urgency === 'completed' ? 'opacity-60 bg-muted/30' : ''}`}>
      <div className="flex items-start gap-3 mb-4">
        <div className="flex-1">
          {config.label && (
            <span className={`text-xs font-semibold ${config.labelColor} mb-1 block uppercase tracking-wide`}>
              {config.label}
            </span>
          )}
          <h3 className="text-lg font-semibold text-foreground mb-1">{title}</h3>
          {description && <p className="text-sm text-muted-foreground mb-3">{description}</p>}
          {(when || howMuch || why || where || price) && (
            <div className="space-y-1 text-sm">
              {when && (
                <p className="text-foreground">
                  <span className="font-medium text-muted-foreground">When:</span> {when}
                </p>
              )}
              {howMuch && (
                <p className="text-foreground">
                  <span className="font-medium text-muted-foreground">How much:</span> {howMuch}
                </p>
              )}
              {why && (
                <p className="text-foreground">
                  <span className="font-medium text-muted-foreground">Why:</span> {why}
                </p>
              )}
              {where && (
                <p className="text-foreground">
                  <span className="font-medium text-muted-foreground">Where:</span> {where}
                </p>
              )}
              {price && (
                <p className="text-foreground">
                  <span className="font-medium text-muted-foreground">Price:</span> {price}
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mt-4">
        {onSeeDetails && (
          <Button
            onClick={onSeeDetails}
            variant="outline"
            size="default"
            data-testid="button-see-details"
          >
            {t('seeDetails')}
          </Button>
        )}
        {onSeePhoto && (
          <Button
            onClick={onSeePhoto}
            variant="outline"
            size="default"
            data-testid="button-see-photo"
          >
            <Camera className="w-4 h-4 mr-2" />
            {t('seePhoto')}
          </Button>
        )}
        {onWatchVideo && (
          <Button
            onClick={onWatchVideo}
            variant="outline"
            size="default"
            data-testid="button-watch-video"
          >
            <Video className="w-4 h-4 mr-2" />
            {t('watchVideo')}
          </Button>
        )}
        {onCallHelp && (
          <Button
            onClick={onCallHelp}
            variant="outline"
            size="default"
            data-testid="button-call-help"
          >
            <Phone className="w-4 h-4 mr-2" />
            {t('callForHelp')}
          </Button>
        )}
        {onHowMuch && (
          <Button
            onClick={onHowMuch}
            variant="outline"
            size="default"
            data-testid="button-how-much"
          >
            {t('howMuch')}
          </Button>
        )}
        {onRemindMe && (
          <Button
            onClick={onRemindMe}
            variant="outline"
            size="default"
            data-testid="button-remind-me"
          >
            {t('remindMe')}
          </Button>
        )}
        {onGetDirections && (
          <Button
            onClick={onGetDirections}
            variant="outline"
            size="default"
            data-testid="button-get-directions"
          >
            {t('getDirections')}
          </Button>
        )}
        {onMarkDone && urgency !== 'completed' && (
          <Button
            onClick={onMarkDone}
            className="bg-success text-success-foreground hover:bg-success/90"
            size="default"
            data-testid="button-mark-done"
          >
            <CheckCircle2 className="w-4 h-4 mr-2" />
            {t('markAsDone')}
          </Button>
        )}
      </div>
    </Card>
  );
}
