import { hero } from '../../components/hero.js';
import { section } from '../../components/sections.js';
import { photoCarousel } from '../../components/carousel.js';
import { eventList } from '../../blocks/news.js';
import { EVENTS, EVENT_PHOTOS } from '../../data/news.js';
import { t } from '../../lib/i18n.js';

export default () => {
  return [
    hero({
      title: t('Dove {ci siamo incontrati}.', 'Where {we have met}.'),
      visual: photoCarousel(EVENT_PHOTOS, t('Foto dagli eventi', 'Photos from our events')),
      cls: 'hero--deco',
    }),
    section({ tight: true, cls: 'snug' }, eventList(EVENTS)),
  ].join('');
};
