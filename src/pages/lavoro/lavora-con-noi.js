import { hero } from '../../components/hero.js';
import { section } from '../../components/sections.js';
import { label, h2 } from '../../components/text.js';
import { scrollLink } from '../../components/links.js';
import { form, FIELDS } from '../../components/forms.js';
import { POSITIONS, CAREER_AREAS } from '../../data/careers.js';
import { each } from '../../lib/html.js';
import { t } from '../../lib/i18n.js';

/* Una sola pagina: posizioni aperte e, in fondo, la candidatura spontanea. */

const positionCard = (p) => `<article class="jb-card"><span class="jb-tag">${t('Posizione aperta', 'Open position')}</span>
<h3>${p.title}</h3><p>${p.text}</p>${scrollLink('candidatura', t('Candidati', 'Apply'), 'arrow')}</article>`;

const openApplication = () => `<div class="jb-apply">
<div class="jb-apply-tx">${label(t('Candidatura spontanea', 'Open application'))}${h2(t('Non trovi la posizione giusta? {Raccontaci} chi sei.', "Can't find the right position? {Tell us} about yourself."))}
<p>${t("Inviaci la tua candidatura: la leggiamo e ti ricontattiamo quando c'è un'opportunità adatta.", "Send us your application: we'll read it and get back to you when a suitable opportunity comes up.")}</p></div>
${form({
    id: 'candidatura-form',
    submit: t('Invia la candidatura', 'Send application'),
    fields: [
      FIELDS.name,
      FIELDS.email,
      { type: 'select', name: 'area', label: t('Area di interesse', 'Area of interest'), options: CAREER_AREAS },
      FIELDS.message,
      { type: 'file', name: 'cv', label: t('Curriculum', 'CV') },
      FIELDS.privacy,
    ],
  })}</div>`;

export default () => [
  hero({
    label: t('Lavora con noi', 'Careers'),
    title: t('Posizioni {aperte}.', 'Open {positions}.'),
    lead: t('Un team giovane e multiculturale che costruisce software, cloud e soluzioni di intelligenza artificiale. Scopri le opportunità o inviaci una candidatura spontanea.', 'A young, multicultural team building software, cloud and artificial intelligence solutions. Explore our opportunities or send us an open application.'),
    visual: false,
    cls: 'hero--deco',
  }),
  section({ tight: true, cls: 'snug' }, `<div class="jb-grid">${each(POSITIONS, positionCard)}</div>`),
  section({ alt: true, id: 'candidatura' }, openApplication()),
].join('');
