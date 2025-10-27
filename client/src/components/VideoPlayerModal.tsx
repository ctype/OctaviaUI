import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Play, Volume2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface VideoPlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  duration?: string;
}

export default function VideoPlayerModal({ isOpen, onClose, title, duration = "2 min" }: VideoPlayerModalProps) {
  const { t } = useTranslation();
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl" data-testid="modal-video-player">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{title}</DialogTitle>
          <p className="text-base text-muted-foreground">{t('duration')}: {duration}</p>
        </DialogHeader>

        <div className="space-y-6">
          <div className="bg-black rounded-lg aspect-video flex items-center justify-center border-2 border-primary/20">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-primary/80 flex items-center justify-center mx-auto mb-4 hover-elevate cursor-pointer">
                <Play className="w-10 h-10 text-white ml-1" />
              </div>
              <p className="text-white text-xl font-bold">{title}</p>
              <p className="text-white/70 text-base mt-2">{t('clickToWatch')} ({duration})</p>
            </div>
          </div>

          <div className="bg-primary/5 p-6 rounded-lg border-2 border-primary/20">
            <h3 className="text-xl font-bold text-foreground mb-3">{t('whatYouWillLearn')}</h3>
            <ul className="space-y-2 text-base text-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">✓</span>
                {t('videoLearn1')}
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">✓</span>
                {t('videoLearn2')}
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">✓</span>
                {t('videoLearn3')}
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">✓</span>
                {t('videoLearn4')}
              </li>
            </ul>
          </div>

          <div className="flex items-center gap-3 p-4 bg-important/10 rounded-lg border-2 border-important/20">
            <Volume2 className="w-6 h-6 text-important" />
            <p className="text-base font-medium text-foreground">
              {t('availableInLanguages')}
            </p>
          </div>

          <Button
            onClick={onClose}
            className="w-full text-lg"
            size="lg"
            data-testid="button-close-video"
          >
            {t('closePhoto')}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
