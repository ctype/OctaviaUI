import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Lightbulb, Droplets, Bug, Sprout, AlertTriangle, CheckCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useTranslation } from 'react-i18next';

export type AdvisoryType = 'irrigation' | 'pest' | 'fertilizer' | 'seed' | 'weather' | 'harvest';

interface AdvisoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: AdvisoryType;
  title: string;
  data?: any;
}

export default function AdvisoryModal({ isOpen, onClose, type, title, data }: AdvisoryModalProps) {
  const { t } = useTranslation();
  
  const icons = {
    irrigation: <Droplets className="w-12 h-12 text-primary" />,
    pest: <Bug className="w-12 h-12 text-urgent" />,
    fertilizer: <Sprout className="w-12 h-12 text-success" />,
    seed: <Sprout className="w-12 h-12 text-primary" />,
    weather: <AlertTriangle className="w-12 h-12 text-important" />,
    harvest: <CheckCircle className="w-12 h-12 text-success" />,
  };

  const getAdvisoryContent = () => {
    if (type === 'irrigation') {
      return {
        recommendation: t('irrigationRecommendation'),
        why: [t('irrigationWhy1'), t('irrigationWhy2'), t('irrigationWhy3'), t('irrigationWhy4')],
        howMuch: t('irrigationHowMuch'),
        steps: [t('irrigationStep1'), t('irrigationStep2'), t('irrigationStep3'), t('irrigationStep4')],
        impact: t('irrigationImpact'),
        globalBenchmark: t('irrigationGlobal')
      };
    } else if (type === 'pest') {
      return {
        recommendation: t('pestRecommendation'),
        why: [t('pestWhy1'), t('pestWhy2'), t('pestWhy3'), t('pestWhy4')],
        howMuch: t('pestHowMuch'),
        steps: [t('pestStep1'), t('pestStep2'), t('pestStep3'), t('pestStep4'), t('pestStep5')],
        impact: t('pestImpact'),
        globalBenchmark: t('pestGlobal')
      };
    } else {
      return {
        recommendation: t('fertilizerRecommendation'),
        why: [t('fertilizerWhy1'), t('fertilizerWhy2'), t('fertilizerWhy3'), t('fertilizerWhy4')],
        howMuch: t('fertilizerHowMuch'),
        steps: [t('fertilizerStep1'), t('fertilizerStep2'), t('fertilizerStep3'), t('fertilizerStep4'), t('fertilizerStep5')],
        impact: t('fertilizerImpact'),
        globalBenchmark: t('fertilizerGlobal')
      };
    }
  };

  const content = getAdvisoryContent();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto" data-testid="modal-advisory">
        <DialogHeader>
          <div className="flex items-center gap-4 mb-4">
            {icons[type]}
            <div>
              <DialogTitle className="text-3xl font-bold">{title}</DialogTitle>
              <DialogDescription className="text-lg mt-2">
                {t('aiAdvisory')}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          <Card className="p-5 bg-primary/5 border border-primary/20">
            <div className="flex items-start gap-3">
              <Lightbulb className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground mb-2 uppercase tracking-wide">{t('octaviaRecommendation')}</h3>
                <p className="text-lg font-bold text-primary">{content.recommendation}</p>
              </div>
            </div>
          </Card>

          <div>
            <h3 className="text-base font-semibold text-foreground mb-3">{t('whyThisMatters')}</h3>
            <ul className="space-y-2">
              {content.why.map((reason, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-primary font-semibold flex-shrink-0">{idx + 1}.</span>
                  <p className="text-sm text-foreground">{reason}</p>
                </li>
              ))}
            </ul>
          </div>

          <Card className="p-4 bg-success/5 border border-success/20">
            <h3 className="text-sm font-semibold text-muted-foreground mb-2 uppercase tracking-wide">{t('howMuchQuantity')}</h3>
            <p className="text-base font-bold text-success">{content.howMuch}</p>
          </Card>

          <div>
            <h3 className="text-base font-semibold text-foreground mb-3">{t('stepByStepGuide')}</h3>
            <div className="space-y-3">
              {content.steps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">{idx + 1}</span>
                  </div>
                  <p className="text-sm text-foreground pt-1">{step}</p>
                </div>
              ))}
            </div>
          </div>

          <Card className="p-4 bg-muted/50 border border-border">
            <h3 className="text-sm font-semibold text-foreground mb-2">{t('expectedImpact')}</h3>
            <p className="text-base font-bold text-success mb-3">{content.impact}</p>
            <div className="border-t pt-3">
              <h4 className="text-xs font-semibold text-muted-foreground mb-1 uppercase tracking-wide">{t('globalBestPractice')}</h4>
              <p className="text-sm text-foreground">{content.globalBenchmark}</p>
            </div>
          </Card>

          <Button
            onClick={onClose}
            className="w-full"
            size="default"
            data-testid="button-close-advisory"
          >
            {t('gotItIllDoThis')}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
