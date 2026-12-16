import { hero } from '../../components/hero.js';
import { section } from '../../components/sections.js';
import { sectionHead } from '../../components/text.js';
import { eventGroups, eventPhotos } from '../../blocks/news.js';
import { EVENT_GROUPS, EVENT_PHOTOS } from '../../data/news.js';
import { t } from '../../lib/i18n.js';

/* Eventi: i tre ambiti in riquadri sfalsati su fondo crema, poi tutte le foto insieme in un carosello. */
export default () => [
  hero({
    title: t('Dove {ci siamo incontrati}.', 'Where {we have met}.'),
    lead: t(
      'Da anni partecipiamo agli eventi della community tecnologica, in Calabria e non solo: per imparare, condividere quello che sappiamo e incontrare chi fa il nostro stesso lavoro.',
      'For years we have taken part in tech community events, in Calabria and beyond: to learn, share what we know and meet people who do the same work as us.',
    ),
    visual: false,
    cls: 'hero--deco',
  }),
  section({ cls: 'snug sec-crema evg-sec' }, eventGroups(EVENT_GROUPS)),
  section({ cls: 'snug evp-sec' },
    sectionHead(t('Foto dagli eventi', 'Photos from our events'), t('Il team, {sul campo}', 'The team, {out in the field}'))
    + eventPhotos(EVENT_PHOTOS)),
].join('');
