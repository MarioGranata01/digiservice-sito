import { t } from '../lib/i18n.js';
import passIt from '../assets/prodotti/archiviart/passaporto-it.png';
import passEn from '../assets/prodotti/archiviart/passaporto-en.png';
import tabIt from '../assets/prodotti/archiviart/tabularia-it.png';
import tabEn from '../assets/prodotti/archiviart/tabularia-en.png';
import cedIt from '../assets/prodotti/archiviart/cedia-it.png';
import cedEn from '../assets/prodotti/archiviart/cedia-en.png';
import proIt from '../assets/prodotti/archiviart/profilert-it.png';
import proEn from '../assets/prodotti/archiviart/profilert-en.png';
import logoTab from '../assets/prodotti/archiviart/logo-tabularia.png';
import logoCed from '../assets/prodotti/archiviart/logo-cedia.png';
import logoPro from '../assets/prodotti/archiviart/logo-profilert.png';

/*
 * Contenuti della pagina Archiviart.
 * Fonte di testi e immagini: il sito ufficiale archiviart.com (home, CEDiA, Tabularia, Profilert), in italiano e inglese.
 * Le immagini sono ritagli delle schede dimostrative del sito ufficiale (con dati inventati), una versione per lingua:
 * t(immagineIt, immagineEn) sceglie quella giusta. Loghi di Tabularia, CEDiA e Profilert dal sito ufficiale.
 * Azioni della pagina: «Richiedi accesso» e «Sito ufficiale».
 */

export const AA_HERO = {
  title: t("Archiviart: il {passaporto digitale} delle opere d'arte.", 'Archiviart: the {digital passport} for works of art.'),
  lead: t(
    "Archiviart digitalizza, tutela e organizza il patrimonio artistico e documentale, dalla storia all'attualità. Ogni opera viene registrata digitalmente e la sua storia tracciata nel tempo, con prove verificabili da chiunque.",
    'Archiviart digitises, protects and organises artistic and documentary heritage, past and present. Every work is registered digitally and its history traced over time, with proof that anyone can verify.',
  ),
  image: t(passIt, passEn),
  imageAlt: t("La copertina del passaporto dell'opera di Archiviart", 'The cover of the Archiviart artwork passport'),
};

export const AA_PROBLEMS = [
  { title: t('Carte fragili', 'Fragile paper'), text: t("La storia dell'arte vive in cartelle, diari d'artista, lettere, fotografie d'epoca e registri d'inventario, che tempo, ambiente e imprevisti possono deteriorare.", "Art history lives in folders, artists' diaries, letters, vintage photographs and inventory registers, which time, climate and accidents can wear away.") },
  { title: t('Impossibile cercare', 'Impossible to search'), text: t('Trovare un solo documento significa spesso sfogliare decenni di carta.', 'Finding a single document often means leafing through decades of paper.') },
  { title: t('Una storia da dimostrare', 'A history to prove'), text: t("Un'opera vale quanto la sua storia: provenienza, proprietari, prestiti e perizie devono essere documentati e verificabili.", 'A work is worth as much as its history: provenance, owners, loans and appraisals must be documented and verifiable.') },
  { title: t('Memoria che si perde', 'Memory that fades'), text: t('Chi conosce le opere non ci sarà per sempre: la loro storia va registrata oggi, confermata da chi la conosce.', 'Those who know the works will not be here forever: their history needs recording today, confirmed by the people who know it.') },
];

/* I tre strumenti dell'ecosistema, con le schede dimostrative del sito ufficiale */
export const AA_TOOLS = [
  {
    image: t(tabIt, tabEn), bar: false, logo: logoTab,
    alt: t("Scheda d'esempio di Tabularia con provenienza e quotazione di un'opera", 'Sample Tabularia record with the provenance and valuation of a work'),
    label: t('Tabularia · il database', 'Tabularia · the database'),
    title: t('La storia e il {valore} di ogni opera', 'The history and {value} of every work'),
    text: t("Il database privato di Archiviart: uno spazio sicuro dove documenti, schede e immagini delle opere vengono conservati, organizzati e resi ricercabili. Per ogni opera integra tre dimensioni.", "Archiviart's private database: a secure space where documents, records and images of works are preserved, organised and made searchable. For every work it brings together three dimensions."),
    points: [
      t('Provenienza (chain of title): i passaggi di proprietà nel tempo', 'Provenance (chain of title): changes of ownership over time'),
      t("Quotazione, tra mercato privato, pubblico e d'asta", 'Valuation, across private, public and auction markets'),
      t('Proiezione di come il valore può evolvere nei prossimi anni', 'A projection of how the value may evolve in the coming years'),
    ],
  },
  {
    image: t(cedIt, cedEn), bar: false, logo: logoCed,
    alt: t('Schema di CEDiA: i dati entrano, diventano tracciabili e tornano protetti', 'CEDiA diagram: data comes in, becomes traceable and goes back protected'),
    label: t('CEDiA · la certificazione', 'CEDiA · the certification'),
    title: t('Ciò che ci affidi ti torna {protetto e verificabile}', 'What you entrust to us comes back {protected and verifiable}'),
    text: t("CEDiA (Certificazione Diagnostica Identitaria Anagrafica) raccoglie i dati da archivisti, istituzioni, curatori, collezionisti, artisti e studiosi, li custodisce in Tabularia e li restituisce protetti.", 'CEDiA (Certificazione Diagnostica Identitaria Anagrafica: diagnostic, identity and registry certification) collects data from archivists, institutions, curators, collectors, artists and scholars, keeps it in Tabularia and returns it protected.'),
    points: [
      t("File digitali e dossier completi dell'opera", 'Digital files and complete artwork dossiers'),
      t('Certificati phygital: certificati fisici con chip NFC', 'Phygital certificates: physical certificates with an NFC chip'),
      t('Sigillo crittografico su blockchain, verificabile da chiunque', 'A cryptographic seal on the blockchain that anyone can verify'),
      t('Dati sempre privati: su blockchain va solo il sigillo', 'Data always private: only the seal goes on the blockchain'),
    ],
  },
  {
    image: t(proIt, proEn), bar: false, logo: logoPro,
    alt: t("Profilo d'esempio di un restauratore su Profilert", 'Sample profile of a restorer on Profilert'),
    label: t('Profilert · la rete', 'Profilert · the network'),
    title: t("Chi lavora con l'arte, {verificato}", 'The people who work with art, {verified}'),
    text: t("La rete professionale dell'arte: ogni professionista ha un profilo che racconta competenze ed esperienze, per trovare la figura giusta per ogni esigenza.", 'The professional network of the art world: every professional has a profile showing their skills and experience, so you can find the right person for every need.'),
    points: [
      t('Artisti, restauratori, periti, trasportatori specializzati e altri esperti', 'Artists, restorers, appraisers, specialist shippers and other experts'),
      t('Ogni profilo verificato dal team di Archiviart', 'Every profile verified by the Archiviart team'),
      t('Interventi sulle opere registrati in Tabularia', 'Work on artworks recorded in Tabularia'),
    ],
  },
];
export const AA_TOOLS_NOTE = t('Schede dimostrative dal sito ufficiale: nomi, dati e valori sono inventati.', 'Sample records from the official website: names, data and values are invented.');

/* La ricerca nell'archivio digitalizzato */
export const AA_SEARCH = {
  label: t('Ricerca', 'Search'),
  title: t('Decenni di carta, {una sola ricerca}', 'Decades of paper, {one search}'),
  text: t("Archiviart trasforma il patrimonio analogico in un archivio digitale vivo, sicuro e interconnesso. Cerchi un nome, un luogo o una data e ritrovi in pochi secondi ogni documento che li cita.", 'Archiviart turns analogue heritage into a living, secure and connected digital archive. Search for a name, a place or a date and find every document that mentions it in seconds.'),
  materialsTitle: t('Cosa si digitalizza', 'What gets digitised'),
  materials: [
    t('Archivi storici', 'Historical archives'), t('Lettere manoscritte', 'Handwritten letters'), t("Diari d'artista", "Artists' diaries"),
    t("Fotografie d'epoca", 'Vintage photographs'), t('Cataloghi cartacei', 'Printed catalogues'), t("Registri d'inventario", 'Inventory registers'),
    t('Provenienze', 'Provenance records'), t('Schizzi', 'Sketches'), t('Prestiti per mostre', 'Exhibition loans'),
  ],
};

export const AA_AUDIENCES = [
  { title: t('Archivi, fondazioni e musei', 'Archives, foundations and museums'), hook: t('Migliaia di carte, difficili da ritrovare.', 'Thousands of papers, hard to find again.'), text: t('Le digitalizziamo e le rendiamo ricercabili: scrivi un nome e trovi ogni documento che lo cita.', 'We digitise them and make them searchable: type a name and find every document that mentions it.') },
  { title: t('Gallerie e collezionisti', 'Galleries and collectors'), hook: t("Un'opera vale quanto la sua storia.", 'A work is worth as much as its history.'), text: t('Ogni opera ha una scheda con provenienza, proprietari, prestiti e perizie, che chiunque può verificare.', 'Every work has a record of its provenance, owners, loans and appraisals, which anyone can verify.') },
  { title: t('Artisti ed eredi', 'Artists and estates'), hook: t('Chi conosce le opere non ci sarà per sempre.', 'Those who know the works will not be here forever.'), text: t('Registra oggi le opere e la loro storia, confermate da chi le conosce.', 'Register the works and their history today, confirmed by the people who know them.') },
  { title: t("Professionisti dell'arte", 'Art professionals'), hook: t('Le competenze contano se qualcuno le trova.', 'Skills count when someone can find them.'), text: t("Un profilo verificato, visibile a chi cerca un operatore dell'arte: restauratori, periti, trasportatori.", 'A verified profile, visible to anyone looking for an art professional: restorers, appraisers, shippers.') },
];

export const AA_CTA = {
  title: t('Porta il tuo patrimonio nel suo {futuro digitale}.', 'Bring your heritage into its {digital future}.'),
  text: t("Archiviart è in anteprima riservata a una piccola cerchia di realtà del settore: raccontaci il tuo patrimonio e ti assicuriamo un posto.", "Archiviart is opening in a private preview to a small circle of organisations in the sector: tell us about your heritage and we'll save you a place."),
};
