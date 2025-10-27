import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ZoomIn, Download } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface PhotoViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
}

export default function PhotoViewerModal({ isOpen, onClose, title, description }: PhotoViewerModalProps) {
  const { t } = useTranslation();
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl" data-testid="modal-photo-viewer">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{title}</DialogTitle>
          {description && <p className="text-base text-muted-foreground">{description}</p>}
        </DialogHeader>

        <div className="space-y-6">
          <div className="bg-muted rounded-lg aspect-video flex items-center justify-center border-2 border-primary/20">
            <div className="text-center p-8">
              <ZoomIn className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-xl font-bold text-foreground mb-2">{title}</p>
              <p className="text-base text-muted-foreground">{description}</p>
            </div>
          </div>

          <div className="bg-primary/5 p-6 rounded-lg border-2 border-primary/20">
            <h3 className="text-xl font-bold text-foreground mb-3">{t('whatYouSee')}</h3>
            <ul className="space-y-2 text-base text-foreground">
              <li className="flex items-start gap-2">
                <span className="text-urgent font-bold">•</span>
                {t('pestPhoto1')}
              </li>
              <li className="flex items-start gap-2">
                <span className="text-urgent font-bold">•</span>
                {t('pestPhoto2')}
              </li>
              <li className="flex items-start gap-2">
                <span className="text-urgent font-bold">•</span>
                {t('pestPhoto3')}
              </li>
            </ul>
          </div>

          <div className="flex gap-4">
            <Button
              variant="outline"
              className="flex-1 text-lg"
              size="lg"
              data-testid="button-download-photo"
            >
              <Download className="w-5 h-5 mr-2" />
              {t('downloadPhoto')}
            </Button>
            <Button
              onClick={onClose}
              className="flex-1 text-lg"
              size="lg"
              data-testid="button-close-photo"
            >
              {t('closePhoto')}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
