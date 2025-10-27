import { useTranslation } from 'react-i18next';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, MessageCircle, Video, BookOpen } from 'lucide-react';

export default function Help() {
  const { t } = useTranslation();

  const videos = [
    { title: 'How to identify pests', duration: '2' },
    { title: 'When to water groundnut', duration: '3' },
    { title: 'How to apply fertilizer', duration: '2' },
    { title: 'Best time to harvest', duration: '3' },
  ];

  const faqs = [
    'When should I sow?',
    'How much water is needed?',
    'Which fertilizer to use?',
    'How to control pests?',
  ];

  return (
    <div className="pb-24 space-y-6">
      <div className="px-6">
        <Card className="p-8 bg-primary/5">
          <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
            <Phone className="w-8 h-8 text-primary" />
            {t('talkToExpertNow')}
          </h2>
          <div className="space-y-4">
            <Button
              className="w-full bg-success text-success-foreground hover:bg-success/90 text-xl"
              size="lg"
              data-testid="button-call-expert"
              onClick={() => console.log('Call expert')}
            >
              <Phone className="w-6 h-6 mr-3" />
              Call 1800-XXX-XXXX ({t('tollFree')})
            </Button>
            <Button
              className="w-full bg-primary text-primary-foreground text-xl"
              size="lg"
              data-testid="button-whatsapp"
              onClick={() => console.log('WhatsApp')}
            >
              <MessageCircle className="w-6 h-6 mr-3" />
              {t('sendWhatsApp')}
            </Button>
          </div>
        </Card>
      </div>

      <div className="px-6">
        <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
          <Video className="w-8 h-8 text-primary" />
          {t('videoLibrary')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {videos.map((video, idx) => (
            <Card
              key={idx}
              className="p-6 hover-elevate cursor-pointer"
              onClick={() => console.log('Play video:', video.title)}
              data-testid={`video-card-${idx}`}
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Video className="w-8 h-8 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-lg font-semibold text-foreground mb-1">🎥 {video.title}</p>
                  <p className="text-base text-muted-foreground">{video.duration} {t('minutes')}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="px-6">
        <Card className="p-6 bg-success/5">
          <h2 className="text-2xl font-bold text-foreground mb-4">🌾 {t('successStories')}</h2>
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-primary flex-shrink-0" />
            <div>
              <p className="text-xl font-semibold text-foreground mb-2">
                See how Suresh increased yield by 50%
              </p>
              <Button
                variant="outline"
                size="lg"
                data-testid="button-watch-success-story"
                onClick={() => console.log('Watch success story')}
              >
                <Video className="w-5 h-5 mr-2" />
                Watch 1 {t('minutes')} video
              </Button>
            </div>
          </div>
        </Card>
      </div>

      <div className="px-6">
        <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
          <BookOpen className="w-8 h-8 text-primary" />
          {t('commonQuestions')}
        </h2>
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <Card
              key={idx}
              className="p-6 hover-elevate cursor-pointer"
              onClick={() => console.log('Open FAQ:', faq)}
              data-testid={`faq-${idx}`}
            >
              <p className="text-xl font-medium text-foreground">{faq}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
