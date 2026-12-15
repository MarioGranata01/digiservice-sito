import { hero } from '../../components/hero.js';
import { section } from '../../components/sections.js';
import { articleGrid } from '../../blocks/news.js';
import { ARTICLES } from '../../data/news.js';
import { t } from '../../lib/i18n.js';

export default () => [
  hero({
    label: 'Blog',
    title: t('Il blog di {Digiservice}.', 'The {Digiservice} blog.'),
    lead: t('Idee e casi pratici su intelligenza artificiale, cloud, sviluppo software, DevOps e innovazione.', 'Ideas and practical cases on artificial intelligence, cloud, software development, DevOps and innovation.'),
    visual: false,
    cls: 'hero--deco',
  }),
  section({ tight: true, cls: 'snug' }, articleGrid(ARTICLES)),
].join('');
