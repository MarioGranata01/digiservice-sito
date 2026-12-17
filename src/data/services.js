import { SCENES } from './scenes.js';
import { LLM_TECHNIQUES } from './technologies.js';
import { todo } from '../components/text.js';
import { t } from '../lib/i18n.js';

/*
 * Le sette aree di servizio. Ogni voce genera:
 *  - la propria pagina (pages/servizi/servizio.js)
 *  - la card nelle griglie servizi (blocks/services.js)
 *  - le voci di menu, footer e mappa del sito.
 *
 * Campi:
 *  id, title (nome breve), url, scene, summary (testo della card),
 *  heroTitle ({…} = rosso), lead, problems, activities, tech, techNote?,
 *  benefits, ctaTitle, related (id di pagine), extraAction?
 *  problems, activities, benefits: voci { title, text }; stepsTitle (facoltativo): titolo della sezione attività
 */
export const SERVICES = [
  {
    id: 'consulenza-ict',
    title: t('Consulenza ICT', 'ICT Consulting'),
    url: '/consulenza-ict/',
    scene: SCENES.orbitTeam,
    summary: t('Analisi del contesto, roadmap tecnologiche e cyber security per scegliere le soluzioni giuste e proteggere dati e sistemi.', 'Context analysis, technology roadmaps and cyber security to choose the right solutions and protect data and systems.'),
    heroTitle: t('Consulenza ICT: la {tecnologia giusta} per i tuoi obiettivi.', 'ICT consulting: the {right technology} for your goals.'),
    lead: t(
      "Scegliere la tecnologia sbagliata costa più che scegliere lentamente. La nostra consulenza ICT parte dal contesto dell'azienda, individua dove migliorare e definisce una roadmap concreta, allineata agli obiettivi di business. Non partiamo da un catalogo di prodotti: partiamo dalle persone, dai processi e dai sistemi che già ci sono, e ti aiutiamo a decidere cosa tenere, cosa far evolvere e cosa sostituire.",
      "Choosing the wrong technology costs more than choosing slowly. Our ICT consulting starts from your company's context, identifies where to improve and defines a concrete roadmap aligned with your business goals. We don't start from a product catalogue: we start from the people, processes and systems already in place, and help you decide what to keep, what to evolve and what to replace.",
    ),
    problems: [
      { title: t('Troppe opzioni, poca chiarezza', 'Too many options, too little clarity'), text: t('Cloud, software, intelligenza artificiale: le alternative sono tante e ogni fornitore promette vantaggi. Serve qualcuno che metta ordine, confronti le soluzioni con criteri oggettivi e dica con chiarezza cosa serve davvero all\'azienda e cosa no.', 'Cloud, software, artificial intelligence: there are many alternatives and every vendor promises benefits. You need someone to bring order, compare solutions against objective criteria and say clearly what the company really needs and what it does not.') },
      { title: t('Sistemi che rallentano il lavoro', 'Systems that slow work down'), text: t('Applicazioni nate in momenti diversi, che non dialogano tra loro e costringono a passaggi manuali. Il risultato sono dati duplicati, errori di trascrizione e persone che dedicano tempo a far funzionare gli strumenti invece di usarli.', "Applications built at different times that don't talk to each other and force manual steps. The result is duplicated data, transcription errors and people spending time making tools work instead of using them.") },
      { title: t('Rischi informatici non misurati', 'Unmeasured IT risks'), text: t('Non è chiaro quali dati sono esposti, chi vi accede e cosa succede in caso di attacco o guasto. Senza una mappa dei rischi è difficile stabilire dove intervenire per primo e quanto investire nella protezione.', "It isn't clear which data is exposed, who can access it and what happens in the event of an attack or failure. Without a risk map it is hard to decide where to act first and how much to invest in protection.") },
      { title: t('Nessuna roadmap condivisa', 'No shared roadmap'), text: t("Gli investimenti IT si decidono caso per caso, senza un piano che li colleghi agli obiettivi dell'azienda. Si rincorrono le urgenze, e le scelte di oggi rendono più difficili quelle di domani.", "IT investments are decided case by case, with no plan linking them to the company's goals. Urgent matters get chased, and today's choices make tomorrow's harder.") },
    ],
    activities: [
      { title: t('Analisi', 'Analysis'), text: t('Ascoltiamo le persone, studiamo processi e sistemi esistenti e individuiamo dove migliorare. Partiamo dal lavoro quotidiano, perché è lì che si vedono i problemi reali e le opportunità più concrete.', 'We listen to your people, study existing processes and systems and pinpoint where to improve. We start from daily work, because that is where the real problems and the most practical opportunities show up.') },
      { title: 'Roadmap', text: t('Definiamo un piano concreto, con interventi, priorità e tempi. Ogni passo è collegato a un obiettivo dell\'azienda, così puoi valutare l\'investimento e seguirne l\'avanzamento.', 'We define a concrete plan, with actions, priorities and timescales. Every step is tied to a company goal, so you can assess the investment and follow its progress.') },
      { title: t('Scelta delle soluzioni', 'Choosing solutions'), text: t('Affianchiamo chi decide nel confronto tra alternative e fornitori, con criteri chiari. Mettiamo a confronto costi, benefici, rischi e impatto sull\'organizzazione, in modo che la scelta sia motivata e documentata.', 'We support decision-makers in comparing alternatives and vendors, using clear criteria. We weigh costs, benefits, risks and impact on the organisation, so the choice is well-founded and documented.') },
      { title: t('Accompagnamento', 'Ongoing support'), text: t('Seguiamo la realizzazione e restiamo al fianco dell\'azienda lungo tutta la trasformazione digitale. Coordiniamo i fornitori, verifichiamo che il lavoro rispetti il piano e correggiamo la rotta quando serve.', 'We oversee delivery and stay alongside the company throughout its digital transformation. We coordinate suppliers, check that the work follows the plan and adjust course when needed.') },
      { title: t('Formazione', 'Training'), text: t('Prepariamo gli utenti ai nuovi sistemi, perché vengano usati davvero. Un buon strumento rende solo se le persone lo capiscono e lo sentono utile per il proprio lavoro.', 'We prepare users for the new systems, so they are actually used. A good tool only pays off if people understand it and find it useful in their own work.') },
    ],
    tech: [t('Approccio indipendente dal fornitore', 'Vendor-independent approach')],
    techNote: t("La scelta nasce dall'analisi, non dal catalogo.", 'The choice comes from analysis, not from a catalogue.'),
    benefits: [
      { title: t('Decisioni motivate', 'Well-founded decisions'), text: t('Ogni scelta tecnologica ha una ragione chiara, comprensibile anche a chi non è tecnico. Puoi spiegarla alla direzione, al team e ai fornitori, e riprenderla quando il contesto cambia.', 'Every technology choice has a clear rationale that non-technical people can follow too. You can explain it to management, the team and suppliers, and revisit it when the context changes.') },
      { title: t('Priorità chiare', 'Clear priorities'), text: t('Sai cosa fare prima, cosa dopo e dove conviene investire. Il budget va dove produce più valore, senza disperdersi in interventi scollegati.', 'You know what to do first, what comes next and where it pays to invest. Budget goes where it creates most value, without being scattered across unconnected interventions.') },
      { title: t('Rischi sotto controllo', 'Risks under control'), text: t('Le vulnerabilità vengono individuate e ridotte prima che diventino un problema. La sicurezza smette di essere un tema rimandato e diventa parte del piano.', 'Vulnerabilities are identified and reduced before they become a problem. Security stops being a postponed topic and becomes part of the plan.') },
      { title: t('Persone pronte', 'People ready to go'), text: t('Il team conosce i nuovi strumenti e li usa con sicurezza. Il passaggio ai nuovi sistemi è più rapido e il lavoro non si ferma durante il cambiamento.', 'Your team knows the new tools and uses them with confidence. The move to new systems is faster and work does not stall during the change.') },
    ],
    ctaTitle: t('Vuoi un parere indipendente sulla tua infrastruttura IT?', 'Would you like an independent view of your IT infrastructure?'),
    related: ['cloud-solutions', 'cyber-security', 'data-analytics', 'sviluppo-software'],
  },
  {
    id: 'cloud-solutions',
    title: t('Soluzioni e architetture cloud', 'Cloud Solutions & Architecture'),
    url: '/cloud-solutions/',
    scene: SCENES.cloud,
    summary: t('Architetture scalabili e ad alta disponibilità su AWS, Microsoft Azure e Google Cloud, con migrazioni end-to-end.', 'Scalable, highly available architectures on AWS, Microsoft Azure and Google Cloud, with end-to-end migrations.'),
    heroTitle: t('Architetture cloud {scalabili}, sicure e sotto controllo.', '{Scalable}, secure cloud architectures, fully under control.'),
    lead: t(
      "Il cloud rende un'azienda più veloce solo se è progettato bene. Disegniamo e realizziamo architetture moderne, scalabili e ad alta disponibilità sulle principali piattaforme del mercato, e ti seguiamo dalla scelta alla gestione. Che si tratti di costruire da zero, di migrare ciò che esiste o di mettere ordine in un ambiente cresciuto senza regole, il punto di partenza è sempre lo stesso: capire cosa deve fare il sistema e per chi.",
      'The cloud only makes a company faster if it is well designed. We design and build modern, scalable, highly available architectures on the leading market platforms, and support you from selection through to management. Whether you are building from scratch, migrating what already exists or tidying up an environment that grew without rules, the starting point is always the same: understanding what the system must do, and for whom.',
    ),
    problems: [
      { title: t('Infrastrutture che costano più di quanto rendono', 'Infrastructure that costs more than it delivers'), text: t('Server da mantenere, licenze e manutenzione: costi fissi che pesano anche quando le risorse restano inutilizzate. Spesso si dimensiona tutto per il picco, e per il resto dell\'anno si paga capacità che non serve.', 'Servers to maintain, licences and upkeep: fixed costs that weigh on you even when resources sit idle. Everything is often sized for the peak, and for the rest of the year you pay for capacity you do not need.') },
      { title: t('Applicazioni che non reggono i picchi', 'Applications that buckle under peaks'), text: t('Quando gli utenti aumentano, i sistemi rallentano o si fermano proprio nel momento più importante. Senza un\'architettura pensata per crescere, ogni picco di lavoro diventa un rischio per l\'attività e per la reputazione.', 'When users increase, systems slow down or stop at exactly the wrong moment. Without an architecture designed to grow, every workload peak becomes a risk to the business and to its reputation.') },
      { title: t('Costi cloud fuori controllo', 'Cloud costs out of control'), text: t('Risorse attivate e mai spente, fatture difficili da leggere e da prevedere. Senza regole e monitoraggio, il cloud può costare più dell\'infrastruttura che doveva sostituire.', 'Resources switched on and never switched off, bills that are hard to read and to predict. Without rules and monitoring, the cloud can cost more than the infrastructure it was meant to replace.') },
      { title: t('Paura di migrare', 'Fear of migrating'), text: t('Il timore di interrompere il servizio o di perdere dati blocca un passaggio che sarebbe utile. Con un piano per fasi, prove preliminari e un percorso di ritorno, il rischio si riduce e si può controllare.', 'Worry about disrupting service or losing data holds back a move that would pay off. With a phased plan, trial runs and a way back, the risk shrinks and can be managed.') },
    ],
    activities: [
      { title: t('Valutazione', 'Assessment'), text: t('Analizziamo esigenze, carichi di lavoro e vincoli per scegliere la piattaforma e il modello più adatti. Valutiamo anche i costi attesi, i requisiti di sicurezza e le competenze già presenti in azienda.', 'We analyse needs, workloads and constraints to choose the most suitable platform and model. We also assess expected costs, security requirements and the skills already in the company.') },
      { title: t('Progettazione', 'Design'), text: t('Disegniamo architetture cloud moderne, scalabili e ad alta disponibilità. Ogni componente è pensato per crescere con il carico e per continuare a funzionare anche quando una parte del sistema si guasta.', 'We design modern, scalable, highly available cloud architectures. Every component is designed to grow with the load and to keep working even when part of the system fails.') },
      { title: t('Migrazione', 'Migration'), text: t('Spostiamo applicazioni e dati end-to-end, pianificando ogni passaggio per ridurre i fermi. Prima di spegnere il vecchio sistema verifichiamo che il nuovo si comporti come previsto.', 'We move applications and data end to end, planning every step to minimise downtime. Before switching off the old system we check that the new one behaves as expected.') },
      { title: t('Ottimizzazione', 'Optimisation'), text: t('Rivediamo le infrastrutture esistenti per ridurre i costi operativi e migliorare le prestazioni. Individuiamo risorse sovradimensionate, servizi inutilizzati e margini di miglioramento nella configurazione.', 'We review existing infrastructure to cut operating costs and improve performance. We find oversized resources, unused services and room for improvement in configuration.') },
      { title: t('Sicurezza e conformità', 'Security and compliance'), text: t('Applichiamo elevati standard di sicurezza e conformità fin dalla progettazione. Accessi, cifratura dei dati e copie di sicurezza sono previsti dall\'inizio, non aggiunti alla fine.', 'We apply high standards of security and compliance from the design stage. Access, data encryption and backups are planned from the start, not added at the end.') },
      { title: t('Gestione', 'Management'), text: t('Seguiamo le soluzioni nel tempo, con monitoraggio e interventi quando servono. Tieni sotto controllo prestazioni e spesa, e hai un riferimento a cui rivolgerti se qualcosa cambia.', 'We look after solutions over time, with monitoring and action when needed. You keep performance and spending under control, and have someone to turn to when something changes.') },
    ],
    tech: ['Amazon Web Services', 'Microsoft Azure', 'Google Cloud', 'Kubernetes'],
    benefits: [
      { title: t('Un\'infrastruttura che cresce con te', 'Infrastructure that grows with you'), text: t('Le risorse aumentano o diminuiscono in base al lavoro reale. Non devi prevedere oggi quanto ti servirà tra due anni: l\'architettura si adatta man mano.', 'Resources scale up or down with your actual workload. You do not have to predict today what you will need in two years: the architecture adapts as you go.') },
      { title: t('Costi più prevedibili', 'More predictable costs'), text: t('Paghi ciò che usi, con una spesa che puoi leggere e pianificare. Report e soglie di allerta ti permettono di accorgerti subito di un consumo anomalo.', 'You pay for what you use, with spending you can read and plan. Reports and alert thresholds let you spot unusual consumption straight away.') },
      { title: t('Prestazioni migliori', 'Better performance'), text: t('Applicazioni più veloci e disponibili anche nei momenti di picco. Utenti e clienti trovano il servizio sempre attivo, e il team smette di rincorrere le emergenze.', 'Faster applications that stay available even at peak times. Users and customers find the service always up, and the team stops chasing emergencies.') },
      { title: t('Un unico partner', 'A single partner'), text: t('Dalla progettazione alla gestione, un solo interlocutore che conosce il tuo sistema. Niente passaggi di consegne tra fornitori diversi e responsabilità chiare.', 'From design to management, one point of contact who knows your system. No handovers between different suppliers, and clear responsibilities.') },
    ],
    ctaTitle: t('Stai valutando una migrazione o vuoi ottimizzare il cloud che hai?', 'Considering a migration, or looking to optimise your current cloud?'),
    related: ['devops', 'consulenza-ict', 'sviluppo-software', 'blog'],
  },
  {
    id: 'data-analytics',
    title: t('Dati e analytics', 'Data & Analytics'),
    url: '/data-analytics/',
    scene: SCENES.globe,
    summary: t('Strategie data-driven, data pipeline scalabili e dashboard interattive per trasformare i dati in insight.', 'Data-driven strategies, scalable data pipelines and interactive dashboards to turn data into insight.'),
    heroTitle: t('Dati e analytics: trasforma i dati in {decisioni}.', 'Data & analytics: turn your data into {decisions}.'),
    lead: t(
      "Aiutiamo i clienti a valorizzare il proprio patrimonio informativo, con strategie data-driven orientate alla competitività aziendale. Un'AI utile parte da dati ordinati. Per questo lavoriamo su tutta la filiera: dalla raccolta e pulizia dei dati fino ai report che le persone leggono ogni giorno, con l'obiettivo di rendere l'informazione giusta disponibile alla persona giusta, al momento giusto.",
      'We help clients make the most of their information assets, with data-driven strategies focused on business competitiveness. Useful AI starts with well-organised data. That is why we work across the whole chain: from collecting and cleansing data to the reports people read every day, so that the right information reaches the right person at the right time.',
    ),
    problems: [
      { title: t('Dati raccolti ma non sfruttati', 'Data collected but not used'), text: t('Gestionali, CRM e fogli di calcolo accumulano informazioni che nessuno riesce a usare davvero. I dati ci sono, ma manca il collegamento tra ciò che si raccoglie e le domande a cui l\'azienda deve rispondere.', 'Management systems, CRMs and spreadsheets pile up information that nobody manages to use. The data is there, but there is no link between what is collected and the questions the company needs to answer.') },
      { title: t('Informazioni sparse', 'Scattered information'), text: t('Gli stessi dati vivono in sistemi diversi, con versioni che non coincidono. Ogni reparto ha i propri numeri, e a ogni riunione si perde tempo a capire quali siano quelli giusti.', "The same data lives in different systems, in versions that don't match. Every department has its own figures, and every meeting loses time working out which ones are right.") },
      { title: t('Report fatti a mano', 'Hand-made reports'), text: t('Ore spese a copiare e incollare numeri, con il rischio di errori a ogni passaggio. Quando il report è pronto, i dati sono già vecchi e nessuno ha tempo di analizzarli.', 'Hours spent copying and pasting figures, with the risk of errors at every step. By the time the report is ready the data is already out of date, and nobody has time to analyse it.') },
      { title: t('Decisioni senza numeri', 'Decisions without figures'), text: t("Si sceglie a intuito perché i dati arrivano tardi o non sono affidabili. L'esperienza conta, ma senza riscontri oggettivi è difficile valutare cosa funziona e cosa no.", "Choices rest on gut feeling because data arrives late or can't be trusted. Experience matters, but without objective evidence it is hard to tell what works and what doesn't.") },
    ],
    activities: [
      { title: t('Strategia', 'Strategy'), text: t('Definiamo quali dati servono, a chi e per quali decisioni. Partiamo dalle domande del business e solo dopo scegliamo strumenti e tecnologie, per non costruire report che nessuno userà.', 'We define which data is needed, by whom and for which decisions. We start from business questions and only then choose tools and technologies, so we do not build reports nobody will use.') },
      { title: t('Data pipeline', 'Data pipelines'), text: t('Costruiamo flussi scalabili, capaci di elaborare grandi volumi di dati. I dati arrivano dalle diverse fonti in modo automatico e ripetibile, senza interventi manuali.', 'We build scalable flows capable of processing large volumes of data. Data arrives from the different sources automatically and repeatably, with no manual intervention.') },
      { title: t('Pulizia e trasformazione', 'Cleansing and transformation'), text: t('Puliamo, trasformiamo e arricchiamo i dati con processi ETL/ELT. Eliminiamo duplicati e incongruenze, in modo che tutti lavorino sugli stessi numeri e di quei numeri ci si possa fidare.', 'We cleanse, transform and enrich data with ETL/ELT processes. We remove duplicates and inconsistencies, so everyone works from the same figures and those figures can be trusted.') },
      { title: t('Dashboard e report', 'Dashboards and reports'), text: t('Creiamo dashboard interattive che traducono i dati in indicazioni concrete. Gli indicatori si aggiornano da soli e si possono approfondire con pochi clic, senza chiedere un nuovo report a ogni domanda.', 'We create interactive dashboards that turn data into actionable insight. Indicators update themselves and can be explored in a few clicks, without requesting a new report for every question.') },
      { title: t('Supporto alle decisioni', 'Decision support'), text: t('Portiamo le informazioni giuste a ogni livello dell\'organizzazione. Dalla direzione ai reparti operativi, ciascuno vede gli indicatori che riguardano il proprio lavoro.', 'We bring the right information to every level of the organisation. From management to operational teams, everyone sees the indicators that concern their own work.') },
    ],
    tech: ['ETL/ELT', 'Hadoop', t('Dashboard e report interattivi', 'Interactive dashboards and reports')],
    benefits: [
      { title: t('Decisioni basate sui dati', 'Data-driven decisions'), text: t('Numeri affidabili e aggiornati a supporto di ogni scelta. Le decisioni si confrontano con i fatti, e i risultati si possono misurare nel tempo.', 'Reliable, up-to-date figures behind every choice. Decisions are checked against facts, and results can be measured over time.') },
      { title: t('Informazioni per tutti', 'Information for everyone'), text: t('Ognuno vede i dati che gli servono, quando gli servono. Non serve essere tecnici per consultarli, e i permessi garantiscono che ciascuno acceda solo a ciò che gli compete.', 'Everyone sees the data they need, when they need it. You do not need to be technical to read it, and permissions make sure each person only accesses what is relevant to them.') },
      { title: t('Meno lavoro manuale', 'Less manual work'), text: t('I report si aggiornano da soli e il tempo torna alle analisi. Gli errori di copia diminuiscono e il team si concentra su ciò che i numeri dicono, non su come produrli.', 'Reports update themselves and time goes back into analysis. Copying errors fall and the team focuses on what the numbers say, not on how to produce them.') },
      { title: t('Pronti per l\'intelligenza artificiale', 'Ready for artificial intelligence'), text: t('Dati ordinati sono la base di ogni progetto di AI. Quando deciderai di introdurla, troverai informazioni già pulite, organizzate e raggiungibili.', 'Well-organised data is the foundation of every AI project. When you decide to introduce it, you will find information that is already clean, organised and reachable.') },
    ],
    ctaTitle: t('Vuoi capire cosa dicono i tuoi dati?', 'Want to understand what your data is telling you?'),
    related: ['intelligenza-artificiale', 'cloud-solutions', 'consulenza-ict', 'blog'],
  },
  {
    id: 'cyber-security',
    title: t('Sicurezza informatica', 'Cyber Security'),
    url: '/cyber-security/',
    scene: SCENES.shield,
    summary: t('VAPT, analisi del rischio, IAM e monitoraggio SIEM/SOC per proteggere dati, sistemi e infrastrutture.', 'VAPT, risk analysis, IAM and SIEM/SOC monitoring to protect data, systems and infrastructure.'),
    heroTitle: t('Cyber security a 360° per proteggere {dati, sistemi} e infrastrutture.', 'End-to-end cyber security to protect {data, systems} and infrastructure.'),
    lead: t(
      "Offriamo servizi di cyber security a 360° per proteggere dati, sistemi e infrastrutture dei nostri clienti, dall'analisi del rischio al monitoraggio continuo. La sicurezza non è un prodotto da installare una volta: è un insieme di regole, tecnologie e abitudini da mantenere nel tempo. Ti aiutiamo a capire dove sei esposto, a ridurre i rischi più importanti e a restare protetto man mano che l'azienda cambia.",
      "We offer end-to-end cyber security services to protect our clients' data, systems and infrastructure, from risk analysis to continuous monitoring. Security is not a product you install once: it is a set of rules, technologies and habits to be maintained over time. We help you understand where you are exposed, reduce the most important risks and stay protected as the company changes.",
    ),
    problems: [
      { title: t('Rischi non misurati', 'Unmeasured risks'), text: t('Non è chiaro quali sistemi siano vulnerabili né quanto costerebbe un incidente. Senza una valutazione, le protezioni si scelgono a caso: alcune aree sono sovra-protette, altre restano scoperte.', "It isn't clear which systems are vulnerable or what an incident would cost. Without an assessment, protections are chosen at random: some areas are over-protected while others are left uncovered.") },
      { title: t('Policy assenti o non applicate', 'Policies missing or not enforced'), text: t('Regole di sicurezza scritte una volta e mai verificate, oppure mai scritte. Quando le regole non sono chiare o non vengono controllate, ognuno si comporta a modo suo e i comportamenti rischiosi si diffondono.', 'Security rules written once and never checked, or never written at all. When rules are unclear or unchecked, everyone does things their own way and risky habits spread.') },
      { title: t('Accessi poco controllati', 'Poorly controlled access'), text: t('Account condivisi, permessi troppo ampi, utenze di chi ha lasciato l\'azienda ancora attive. Ogni accesso non necessario è una porta aperta, e in caso di incidente è difficile ricostruire chi ha fatto cosa.', 'Shared accounts, overly broad permissions, accounts of former staff still active. Every unnecessary access is an open door, and after an incident it is hard to reconstruct who did what.') },
      { title: t('Persone non formate', 'Untrained staff'), text: t('Molti attacchi partono da un\'email o da un clic: senza consapevolezza, ogni utente è un punto debole. La tecnologia da sola non basta se chi la usa non riconosce un tentativo di truffa.', 'Many attacks start with an email or a click: without awareness, every user is a weak spot. Technology alone is not enough if the people using it cannot recognise a scam attempt.') },
    ],
    activities: [
      { title: t('Analisi del rischio', 'Risk analysis'), text: t('Valutiamo minacce e impatti e definiamo policy di sicurezza su misura. Individuiamo i dati e i sistemi più importanti e stabiliamo quali protezioni servono per ciascuno, in proporzione al rischio.', 'We assess threats and impacts and define tailored security policies. We identify the most important data and systems and decide which protections each one needs, in proportion to the risk.') },
      { title: t('VAPT', 'VAPT'), text: t('Con Vulnerability Assessment e Penetration Testing cerchiamo le falle prima di chi attacca. Simuliamo gli attacchi in modo controllato e ti consegniamo un elenco di problemi ordinato per gravità, con indicazioni su come risolverli.', 'With Vulnerability Assessment and Penetration Testing we look for weaknesses before attackers do. We simulate attacks in a controlled way and give you a list of issues ranked by severity, with guidance on how to fix them.') },
      { title: t('Identity & Access Management', 'Identity & Access Management'), text: t('Diamo a ogni persona solo gli accessi che le servono, sempre sotto controllo. Gestiamo l\'assegnazione, la revisione e la revoca dei permessi, così che gli accessi seguano i cambi di ruolo e le uscite dall\'azienda.', 'We give each person only the access they need, always under control. We manage granting, reviewing and revoking permissions, so access follows role changes and departures from the company.') },
      { title: t('Monitoraggio continuo', 'Continuous monitoring'), text: t('Con SIEM e SOC sorvegliamo le infrastrutture e interveniamo sugli allarmi. I segnali anomali vengono raccolti, analizzati e gestiti in tempo, prima che diventino un incidente.', 'With SIEM and SOC we watch over infrastructure and act on alerts. Anomalous signals are gathered, analysed and handled in time, before they turn into an incident.') },
      { title: t('Formazione', 'Training'), text: t('Rendiamo i team consapevoli dei rischi con percorsi di awareness. Parliamo un linguaggio semplice, con esempi vicini al lavoro quotidiano, perché le buone abitudini diventino naturali.', 'We raise teams\' awareness of the risks with dedicated programmes. We use plain language, with examples close to everyday work, so good habits become second nature.') },
    ],
    tech: ['VAPT', 'IAM', 'SIEM / SOC'],
    benefits: [
      { title: t('Rischi ridotti', 'Reduced risk'), text: t('Le vulnerabilità sono note, valutate e chiuse in ordine di priorità. Sai dove sei esposto e cosa è stato fatto, e puoi pianificare i prossimi interventi con cognizione di causa.', 'Vulnerabilities are known, assessed and closed in order of priority. You know where you are exposed and what has been done, and can plan the next steps with confidence.') },
      { title: t('Accessi sotto controllo', 'Access under control'), text: t('Sai chi accede a cosa, e puoi dimostrarlo. Questo semplifica anche i controlli interni e le verifiche richieste da clienti, partner e normative.', 'You know who accesses what, and you can prove it. This also makes internal checks easier, as well as the reviews requested by clients, partners and regulations.') },
      { title: t('Sistemi sorvegliati', 'Systems under watch'), text: t('Le anomalie vengono individuate in tempo, non a danno fatto. Ridurre il tempo tra un evento sospetto e la risposta limita l\'impatto sull\'attività.', 'Anomalies are spotted in time, not after the damage is done. Shortening the time between a suspicious event and the response limits the impact on the business.') },
      { title: t('Team consapevoli', 'Aware teams'), text: t('Le persone riconoscono i tentativi di attacco e sanno come comportarsi. Ogni collaboratore diventa una difesa in più, non il punto più fragile.', 'People recognise attack attempts and know how to respond. Every colleague becomes an extra line of defence, not the weakest point.') },
    ],
    ctaTitle: t('Vuoi sapere quanto sono protetti i tuoi sistemi?', 'Want to know how well protected your systems are?'),
    related: ['consulenza-ict', 'cloud-solutions', 'devops', 'chi-siamo'],
  },
  {
    id: 'sviluppo-software',
    title: t('Sviluppo software', 'Software Development'),
    url: '/progettazione-e-sviluppo-software/',
    scene: SCENES.cubesSmall,
    summary: t("Dall'analisi dei requisiti alla messa in produzione: applicazioni web e mobile su misura, con architetture a microservizi e API-first.", 'From requirements analysis to go-live: custom web and mobile applications with microservice and API-first architectures.'),
    heroTitle: t('Sviluppo software su misura, {dalla prima idea} alla produzione.', 'Custom software development, {from first idea} to production.'),
    lead: t(
      "Un software utile nasce da un'esigenza capita bene, non da un elenco di funzioni. Gestiamo l'intero ciclo di vita dell'applicazione: raccolta dei requisiti, progettazione, sviluppo, test, messa in produzione e, dopo, manutenzione ed evoluzione. Lavoriamo a stretto contatto con chi userà il software ogni giorno, per costruire strumenti che si adattano al modo di lavorare dell'azienda e non il contrario.",
      'Useful software starts from a well-understood need, not from a list of features. We manage the entire application lifecycle: requirements gathering, design, development, testing, go-live and, afterwards, maintenance and evolution. We work closely with the people who will use the software every day, to build tools that fit the way the company works, not the other way round.',
    ),
    problems: [
      { title: t('Gestionali lontani dal lavoro reale', 'Software that ignores how you work'), text: t('Il lavoro si adatta al software invece del contrario, tra eccezioni e soluzioni di ripiego. Fogli di calcolo paralleli e procedure non scritte compensano ciò che il programma non sa fare.', 'Work bends to the software rather than the other way round, with exceptions and workarounds. Parallel spreadsheets and unwritten procedures make up for what the program cannot do.') },
      { title: t('Sistemi che non dialogano', 'Systems that don\'t talk to each other'), text: t('Gli stessi dati vanno inseriti più volte in applicazioni diverse. Oltre al tempo perso, ogni inserimento manuale è un\'occasione di errore e di informazioni non allineate.', 'The same data has to be entered several times in different applications. Besides the time lost, every manual entry is a chance for errors and mismatched information.') },
      { title: t('Applicazioni che invecchiano male', 'Applications that age badly'), text: t('Ogni modifica diventa lenta e costosa, e nessuno vuole più toccare il codice. Senza una buona struttura e senza test, ogni aggiornamento rischia di rompere qualcos\'altro.', 'Every change becomes slow and costly, and nobody wants to touch the code any more. Without good structure and tests, every update risks breaking something else.') },
      { title: t('Esperienza incoerente', 'Inconsistent experience'), text: t('Sito, web app e app mobile sembrano prodotti diversi. Interfacce e comportamenti non uniformi disorientano gli utenti e danno un\'immagine poco curata dell\'azienda.', 'Website, web app and mobile app feel like different products. Inconsistent interfaces and behaviour disorient users and give a careless image of the company.') },
    ],
    activities: [
      { title: t('Requisiti', 'Requirements'), text: t('Analizziamo i requisiti funzionali e non funzionali, partendo dal lavoro delle persone. Ascoltiamo chi userà il software e mettiamo per iscritto cosa deve fare, con quali prestazioni e con quali vincoli.', 'We analyse functional and non-functional requirements, starting from how people work. We listen to those who will use the software and put in writing what it must do, how well and within which constraints.') },
      { title: t('Architettura', 'Architecture'), text: t('Progettiamo con microservizi, approccio event-driven e API-first. La struttura che scegliamo rende l\'applicazione più semplice da far crescere e da collegare agli altri sistemi.', 'We design with microservices, event-driven and API-first approaches. The structure we choose makes the application easier to grow and to connect to other systems.') },
      { title: t('Sviluppo', 'Development'), text: t('Realizziamo applicazioni web e mobile, native e cross-platform, curando design, usabilità e prestazioni. Il codice è scritto per essere letto e mantenuto da altri, non solo per funzionare oggi.', 'We build native and cross-platform web and mobile applications, with care for design, usability and performance. The code is written to be read and maintained by others, not just to work today.') },
      { title: t('Test', 'Testing'), text: t('Verifichiamo la qualità lungo tutto il ciclo di vita, prima di ogni rilascio. Combiniamo verifiche manuali e automatiche, così ogni nuova versione conserva ciò che già funzionava.', 'We verify quality throughout the lifecycle, before every release. We combine manual and automated checks, so every new version preserves what already worked.') },
      { title: t('Metodo agile', 'Agile method'), text: t('Lavoriamo con Scrum e Kanban, con rilasci frequenti che puoi provare. Puoi vedere i progressi, dare un parere e cambiare priorità senza aspettare la fine del progetto.', 'We work with Scrum and Kanban, with frequent releases you can try out. You can see progress, give feedback and change priorities without waiting until the end of the project.') },
      { title: t('Evoluzione', 'Evolution'), text: t('Dopo il rilascio seguiamo la manutenzione e l\'evoluzione dell\'applicazione. Correggiamo i problemi, aggiorniamo le tecnologie e aggiungiamo nuove funzioni quando l\'attività lo richiede.', 'After release we look after the application\'s maintenance and evolution. We fix issues, update technologies and add new features as the business requires.') },
    ],
    tech: ['Java', 'Spring', '.NET Core', 'Node.js', 'Angular', 'React', 'Flutter', 'Android', 'Selenium (testing)'],
    benefits: [
      { title: t('Requisiti chiari', 'Clear requirements'), text: t('Prima di scrivere codice sai cosa verrà costruito e perché. Si riducono i malintesi e le sorprese a fine lavori, e il perimetro del progetto resta condiviso.', 'Before any code is written you know what will be built and why. Misunderstandings and last-minute surprises drop, and the scope of the project stays shared.') },
      { title: t('Rilasci iterativi', 'Iterative releases'), text: t('Vedi il software crescere e puoi correggere la rotta strada facendo. Le funzioni più importanti arrivano per prime e si possono usare mentre il resto è ancora in sviluppo.', 'You see the software grow and can adjust course along the way. The most important features arrive first and can be used while the rest is still in development.') },
      { title: t('Software integrato', 'Integrated software'), text: t('Si collega ai tuoi sistemi e cresce insieme all\'azienda. I dati circolano senza doppi inserimenti, e nuove esigenze si aggiungono senza rifare tutto da capo.', 'It connects to your systems and grows with your company. Data flows without double entry, and new needs can be added without starting over.') },
      { title: t('Qualità verificata', 'Verified quality'), text: t('Il testing riduce gli errori in produzione e i costi per correggerli. Ogni rilascio è più prevedibile e gli utenti possono contare su un software stabile.', 'Testing reduces errors in production and the cost of fixing them. Every release is more predictable and users can rely on stable software.') },
    ],
    ctaTitle: t("Hai un'applicazione da costruire o da rifare?", 'Do you have an application to build or rebuild?'),
    related: ['devops', 'cloud-solutions', 'intelligenza-artificiale', 'data-analytics', 'timesheet-connect'],
  },
  {
    id: 'devops',
    title: t('DevOps e automazione', 'DevOps & Automation'),
    url: '/devops/',
    scene: SCENES.loop,
    summary: t('Pipeline CI/CD, infrastruttura come codice e container per rilasci più frequenti e più sicuri.', 'CI/CD pipelines, infrastructure as code and containers for more frequent, safer releases.'),
    heroTitle: t('DevOps e automazione: rilasci {più frequenti} e più sicuri.', 'DevOps & automation: {more frequent}, safer releases.'),
    lead: t(
      "Un rilascio non dovrebbe essere un evento da temere. Aiutiamo le aziende ad adottare cultura e pratiche DevOps che automatizzano l'intero ciclo di build, test e deploy del software. Meno passaggi manuali significa meno errori, tempi più brevi e un team che può concentrarsi sul valore che il software porta, invece che sulle procedure per metterlo online.",
      'A release should not be something to fear. We help companies adopt DevOps culture and practices that automate the entire software build, test and deployment cycle. Fewer manual steps means fewer errors, shorter lead times and a team that can focus on the value the software delivers, rather than on the procedures to put it online.',
    ),
    problems: [
      { title: t('Rilasci manuali e rischiosi', 'Manual, risky releases'), text: t('Ogni messa in produzione richiede ore, attenzione e un po\' di fortuna. Se la procedura vive nella memoria di poche persone, un\'assenza o una distrazione possono fermare tutto.', 'Every deployment takes hours, care and a bit of luck. When the procedure lives in the memory of a few people, an absence or a slip can bring everything to a halt.') },
      { title: t('Ambienti diversi', 'Inconsistent environments'), text: t('Ciò che funziona in sviluppo si rompe in produzione, per differenze difficili da trovare. Configurazioni modificate a mano nel tempo rendono ogni ambiente un caso a sé.', 'What works in development breaks in production, due to differences that are hard to find. Configurations changed by hand over time make every environment a case of its own.') },
      { title: t('Team separati', 'Siloed teams'), text: t('Chi sviluppa e chi gestisce i sistemi lavorano con obiettivi e strumenti diversi. Le responsabilità si rimpallano, i problemi emergono tardi e ogni passaggio di consegne rallenta il lavoro.', 'Developers and operations work with different goals and tools. Responsibilities get passed back and forth, problems surface late and every handover slows the work.') },
      { title: t('Sicurezza a fine progetto', 'Security left until the end'), text: t('I controlli arrivano tardi, quando correggere costa di più. Scoprire una vulnerabilità a pochi giorni dal rilascio costringe a scegliere tra rinviare e correre un rischio.', 'Checks come late, when fixing things costs more. Discovering a vulnerability days before release forces a choice between postponing and taking a risk.') },
    ],
    activities: [
      { title: t('Pipeline CI/CD', 'CI/CD pipelines'), text: t('Automatizziamo build, test e deploy a ogni modifica del codice. Ogni cambiamento viene verificato subito e può arrivare in produzione in modo rapido e ripetibile.', 'We automate build, test and deployment on every code change. Every change is checked straight away and can reach production quickly and repeatably.') },
      { title: t('Infrastructure as code', 'Infrastructure as code'), text: t('Descriviamo l\'infrastruttura in codice con Terraform e Ansible: versionata e ripetibile. Un ambiente si ricrea in poco tempo, e ogni modifica lascia una traccia che si può rivedere.', 'We describe infrastructure in code with Terraform and Ansible: versioned and repeatable. An environment can be recreated in no time, and every change leaves a trail that can be reviewed.') },
      { title: t('Container', 'Containers'), text: t('Pacchettizziamo e orchestriamo le applicazioni con Docker e Kubernetes. L\'applicazione viaggia con tutto ciò che le serve e si comporta allo stesso modo dal computer dello sviluppatore alla produzione.', 'We package and orchestrate applications with Docker and Kubernetes. The application travels with everything it needs and behaves the same way from the developer\'s machine to production.') },
      { title: t('Automazione', 'Automation'), text: t('Eliminiamo i passaggi manuali dalle procedure di sviluppo e rilascio. Le attività ripetitive diventano script e flussi automatici, e il tempo del team si libera per il lavoro che richiede giudizio.', 'We remove manual steps from development and release procedures. Repetitive tasks become scripts and automated flows, freeing the team\'s time for work that needs judgement.') },
      { title: t('Collaborazione', 'Collaboration'), text: t('Avviciniamo sviluppo e operations con strumenti e pratiche comuni. Obiettivi condivisi e visibilità reciproca riducono i malintesi e velocizzano la risoluzione dei problemi.', 'We bring development and operations together with shared tools and practices. Shared goals and mutual visibility reduce misunderstandings and speed up problem solving.') },
      { title: t('Sicurezza', 'Security'), text: t('Integriamo i controlli di sicurezza nella pipeline, fin dall\'inizio. Analisi del codice e verifica delle dipendenze avvengono a ogni modifica, quando correggere è più semplice ed economico.', 'We build security checks into the pipeline from the start. Code analysis and dependency checks happen with every change, when fixing is simpler and cheaper.') },
    ],
    tech: ['Terraform', 'Ansible', 'Docker', 'Kubernetes', t('Ambienti AWS', 'AWS environments')],
    benefits: [
      { title: t('Rilasci frequenti e sicuri', 'Frequent, safe releases'), text: t('Meno rischio operativo a ogni messa in produzione. Rilasci piccoli e frequenti sono più facili da controllare e, se serve, da annullare.', 'Less operational risk with every deployment. Small, frequent releases are easier to control and, if needed, to roll back.') },
      { title: t('Ambienti riproducibili', 'Reproducible environments'), text: t('Sviluppo, test e produzione si comportano allo stesso modo. Si riducono i problemi del tipo «da me funziona» e si trovano prima le cause dei malfunzionamenti.', 'Development, testing and production behave the same way. Problems of the "it works on my machine" kind decrease and the causes of faults are found sooner.') },
      { title: t('Meno lavoro ripetitivo', 'Less repetitive work'), text: t('Il tempo del team va sulle funzionalità, non sulle procedure. Le persone lavorano meglio e le competenze migliori si usano dove contano di più.', 'The team\'s time goes into features, not procedures. People work better and the best skills are used where they matter most.') },
      { title: t('Sicurezza integrata', 'Built-in security'), text: t('I problemi emergono presto, quando costano meno. La sicurezza diventa parte del lavoro quotidiano e non un controllo finale che rallenta tutto.', 'Problems surface early, when they cost less. Security becomes part of daily work and not a final check that slows everything down.') },
    ],
    ctaTitle: t('Vuoi automatizzare il percorso dal codice alla produzione?', 'Want to automate the path from code to production?'),
    related: ['cloud-solutions', 'cyber-security', 'sviluppo-software', 'blog'],
  },
  {
    id: 'intelligenza-artificiale',
    title: t('Intelligenza artificiale', 'Artificial Intelligence'),
    url: '/intelligenza-artificiale/',
    scene: SCENES.neural,
    summary: t("Chatbot intelligenti e agenti AI che automatizzano processi e si collegano ai sistemi che l'azienda usa già.", 'Intelligent chatbots and AI agents that automate processes and connect to the systems your company already uses.'),
    label: 'Artificial Intelligence & Generative AI',
    heroTitle: t('Intelligenza artificiale e {Generative AI} dentro i processi aziendali.', 'Artificial intelligence and {Generative AI} at the heart of business processes.'),
    lead: t(
      "L'intelligenza artificiale crea valore quando smette di essere un esperimento e diventa parte del lavoro quotidiano. Progettiamo e sviluppiamo soluzioni su misura che automatizzano i processi, migliorano l'efficienza operativa e aprono nuove opportunità, collegandosi ai sistemi che l'azienda usa già. Partiamo da un caso d'uso concreto, lo proviamo su dati reali e lo portiamo in produzione solo quando funziona e porta un beneficio misurabile.",
      'Artificial intelligence creates value when it stops being an experiment and becomes part of everyday work. We design and develop custom solutions that automate processes, improve operational efficiency and open up new opportunities, connecting to the systems your company already uses. We start from a concrete use case, test it on real data and take it into production only when it works and brings a measurable benefit.',
    ),
    problems: [
      { title: t('Attività ripetitive', 'Repetitive tasks'), text: t('Documenti da leggere, smistare e riassumere assorbono ore ogni settimana. Sono compiti necessari ma poco stimolanti, che sottraggono tempo ad attività dove serve davvero il giudizio delle persone.', 'Documents to read, sort and summarise take up hours every week. These tasks are necessary but unrewarding, and they take time away from activities where people\'s judgement is really needed.') },
      { title: t('Informazioni difficili da trovare', 'Information that is hard to find'), text: t('Le risposte esistono, ma sono sparse in sistemi diversi e difficili da interrogare. Cercare un\'informazione significa sapere dove guardare, o chiedere a chi se lo ricorda.', 'The answers exist, but they are scattered across systems that are hard to query. Finding a piece of information means knowing where to look, or asking whoever remembers.') },
      { title: t('Assistenza sovraccarica', 'Overloaded support'), text: t('Clienti e utenti aspettano risposte a domande spesso ripetute. Il team di assistenza passa la giornata a rispondere alle stesse richieste, e i casi complessi restano in coda.', 'Customers and users wait for answers to questions that are often repeated. The support team spends the day on the same requests, and complex cases wait in the queue.') },
      { title: t('Dati non sfruttati', 'Untapped data'), text: t('Il patrimonio informativo dell\'azienda resta fermo negli archivi. Documenti, manuali e storico delle richieste contengono conoscenza preziosa che nessuno riesce a consultare in modo rapido.', 'The company\'s information assets sit idle in archives. Documents, manuals and request histories hold valuable knowledge that nobody can consult quickly.') },
    ],
    stepsTitle: t('Soluzioni {su misura}', '{Tailored} solutions'),
    activities: [
      { title: t('Chatbot intelligenti', 'Intelligent chatbots'), text: t('Assistenti capaci di gestire interazioni complesse con utenti e clienti. Rispondono in linguaggio naturale, attingono ai contenuti dell\'azienda e passano la mano a una persona quando serve.', 'Assistants capable of handling complex interactions with users and customers. They answer in natural language, draw on the company\'s own content and hand over to a person when needed.') },
      { title: t('Agenti AI', 'AI agents'), text: t('Agenti autonomi che eseguono attività articolate, prendono decisioni e si integrano con i sistemi aziendali esistenti. Non si limitano a rispondere: portano a termine un compito in più passaggi, con regole e limiti stabiliti insieme.', 'Autonomous agents that carry out complex tasks, make decisions and integrate with existing business systems. They do more than answer: they complete a task in several steps, within rules and limits we define together.') },
      { title: t('AI generativa e LLM', 'Generative AI and LLMs'), text: t('Large Language Models applicati ai sistemi informativi, come nel progetto SiGENERA: generazione di codice, interrogazione dei sistemi, help desk e verbalizzazione. Adattiamo i modelli al contesto del cliente, perché le risposte siano pertinenti e verificabili.', 'Large Language Models applied to information systems, as in the SiGENERA project: code generation, system querying, help desk and meeting minutes. We adapt the models to the client\'s context, so that answers are relevant and verifiable.') },
    ],
    tech: ['Large Language Models', 'Hadoop', ...LLM_TECHNIQUES],
    techNote: t(
      `Fine-tuning, RAG, quantizzazione e prompting avanzato sono le tecniche affrontate nel progetto SiGENERA. Strumenti e modelli usati nei progetti per i clienti: ${todo()}`,
      `Fine-tuning, RAG, quantisation and advanced prompting are the techniques explored in the SiGENERA project. Tools and models used in client projects: ${todo()}`,
    ),
    benefits: [
      { title: t('Meno lavoro manuale', 'Less manual work'), text: t('Le attività ripetitive passano all\'AI, le persone si dedicano al resto. Il tempo recuperato va a ciò che richiede esperienza, relazione e decisione.', 'Repetitive tasks go to AI, so people can focus on the rest. The time recovered goes to what needs experience, relationships and judgement.') },
      { title: t('Informazioni a portata di domanda', 'Information on request'), text: t('Chiedi in linguaggio naturale e ottieni la risposta dai tuoi sistemi. Non serve conoscere la struttura degli archivi: basta formulare la domanda come la faresti a un collega.', 'Ask in plain language and get the answer from your own systems. You do not need to know how the archives are organised: just phrase the question as you would to a colleague.') },
      { title: t('Risposte coerenti', 'Consistent answers'), text: t('Clienti e utenti ricevono risposte rapide e uniformi. La qualità del servizio non dipende da chi risponde né dall\'orario, e le richieste più complesse arrivano alle persone giuste.', 'Customers and users get quick, consistent answers. Service quality does not depend on who replies or the time of day, and the more complex requests reach the right people.') },
      { title: t('Integrata nei sistemi', 'Built into your systems'), text: t('Non uno strumento isolato, ma parte dei processi che usi già. Si collega ai programmi e ai dati esistenti, e le persone la usano senza cambiare il proprio modo di lavorare.', 'Not an isolated tool, but part of the processes you already use. It connects to existing programs and data, and people use it without changing the way they work.') },
    ],
    ctaTitle: t("Dove può aiutarti l'AI nella tua azienda?", 'Where can AI help your business?'),
    related: ['sigenera', 'data-analytics', 'timesheet-connect', 'cloud-solutions', 'blog'],
    extraAction: { to: 'sigenera', label: t('Vedi il progetto SiGENERA', 'See the SiGENERA project'), variant: 'outline' },
  },
];

export const SERVICE_IDS = SERVICES.map((s) => s.id);
export const getService = (id) => SERVICES.find((s) => s.id === id);
