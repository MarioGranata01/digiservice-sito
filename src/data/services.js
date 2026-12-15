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
    lead: t("Scegliere la tecnologia sbagliata costa più che scegliere lentamente. La nostra consulenza ICT parte dal contesto dell'azienda, individua dove migliorare e definisce una roadmap concreta, allineata agli obiettivi di business.", "Choosing the wrong technology costs more than choosing slowly. Our ICT consulting starts from your company's context, identifies where to improve and defines a concrete roadmap aligned with your business goals."),
        problems: [
      { title: t('Troppe opzioni, poca chiarezza', 'Too many options, too little clarity'), text: t('Cloud, software, intelligenza artificiale: le alternative sono tante e ogni fornitore promette vantaggi. Serve qualcuno che metta ordine.', 'Cloud, software, artificial intelligence: there are many alternatives and every vendor promises benefits. You need someone to bring order.') },
      { title: t('Sistemi che rallentano il lavoro', 'Systems that slow work down'), text: t('Applicazioni nate in momenti diversi, che non dialogano tra loro e costringono a passaggi manuali.', "Applications built at different times that don't talk to each other and force manual steps.") },
      { title: t('Rischi informatici non misurati', 'Unmeasured IT risks'), text: t('Non è chiaro quali dati sono esposti, chi vi accede e cosa succede in caso di attacco o guasto.', "It isn't clear which data is exposed, who can access it and what happens in the event of an attack or failure.") },
      { title: t('Nessuna roadmap condivisa', 'No shared roadmap'), text: t("Gli investimenti IT si decidono caso per caso, senza un piano che li colleghi agli obiettivi dell'azienda.", "IT investments are decided case by case, with no plan linking them to the company's goals.") },
    ],
    activities: [
      { title: t('Analisi', 'Analysis'), text: t('Ascoltiamo le persone, studiamo processi e sistemi esistenti e individuiamo dove migliorare.', 'We listen to your people, study existing processes and systems and pinpoint where to improve.') },
      { title: 'Roadmap', text: t('Definiamo un piano concreto, con interventi, priorità e tempi.', 'We define a concrete plan, with actions, priorities and timescales.') },
      { title: t('Scelta delle soluzioni', 'Choosing solutions'), text: t('Affianchiamo chi decide nel confronto tra alternative e fornitori, con criteri chiari.', 'We support decision-makers in comparing alternatives and vendors, using clear criteria.') },
      { title: t('Accompagnamento', 'Ongoing support'), text: t('Seguiamo la realizzazione e restiamo al fianco dell\'azienda lungo tutta la trasformazione digitale.', 'We oversee delivery and stay alongside the company throughout its digital transformation.') },
      { title: t('Formazione', 'Training'), text: t('Prepariamo gli utenti ai nuovi sistemi, perché vengano usati davvero.', 'We prepare users for the new systems, so they are actually used.') },
    ],
    tech: [t('Approccio indipendente dal fornitore', 'Vendor-independent approach')],
    techNote: t("La scelta nasce dall'analisi, non dal catalogo.", 'The choice comes from analysis, not from a catalogue.'),
    benefits: [
      { title: t('Decisioni motivate', 'Well-founded decisions'), text: t('Ogni scelta tecnologica ha una ragione chiara, comprensibile anche a chi non è tecnico.', 'Every technology choice has a clear rationale that non-technical people can follow too.') },
      { title: t('Priorità chiare', 'Clear priorities'), text: t('Sai cosa fare prima, cosa dopo e dove conviene investire.', 'You know what to do first, what comes next and where it pays to invest.') },
      { title: t('Rischi sotto controllo', 'Risks under control'), text: t('Le vulnerabilità vengono individuate e ridotte prima che diventino un problema.', 'Vulnerabilities are identified and reduced before they become a problem.') },
      { title: t('Persone pronte', 'People ready to go'), text: t('Il team conosce i nuovi strumenti e li usa con sicurezza.', 'Your team knows the new tools and uses them with confidence.') },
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
    lead: t("Il cloud rende un'azienda più veloce solo se è progettato bene. Disegniamo e realizziamo architetture moderne, scalabili e ad alta disponibilità sulle principali piattaforme del mercato, e ti seguiamo dalla scelta alla gestione.", 'The cloud only makes a company faster if it is well designed. We design and build modern, scalable, highly available architectures on the leading market platforms, and support you from selection through to management.'),
    problems: [
      { title: t('Infrastrutture che costano più di quanto rendono', 'Infrastructure that costs more than it delivers'), text: t('Server da mantenere, licenze e manutenzione: costi fissi che pesano anche quando le risorse restano inutilizzate.', 'Servers to maintain, licences and upkeep: fixed costs that weigh on you even when resources sit idle.') },
      { title: t('Applicazioni che non reggono i picchi', 'Applications that buckle under peaks'), text: t('Quando gli utenti aumentano, i sistemi rallentano o si fermano proprio nel momento più importante.', 'When users increase, systems slow down or stop at exactly the wrong moment.') },
      { title: t('Costi cloud fuori controllo', 'Cloud costs out of control'), text: t('Risorse attivate e mai spente, fatture difficili da leggere e da prevedere.', 'Resources switched on and never switched off, bills that are hard to read and to predict.') },
      { title: t('Paura di migrare', 'Fear of migrating'), text: t('Il timore di interrompere il servizio o di perdere dati blocca un passaggio che sarebbe utile.', 'Worry about disrupting service or losing data holds back a move that would pay off.') },
    ],
    activities: [
      { title: t('Valutazione', 'Assessment'), text: t('Analizziamo esigenze, carichi di lavoro e vincoli per scegliere la piattaforma e il modello più adatti.', 'We analyse needs, workloads and constraints to choose the most suitable platform and model.') },
      { title: t('Progettazione', 'Design'), text: t('Disegniamo architetture cloud moderne, scalabili e ad alta disponibilità.', 'We design modern, scalable, highly available cloud architectures.') },
      { title: t('Migrazione', 'Migration'), text: t('Spostiamo applicazioni e dati end-to-end, pianificando ogni passaggio per ridurre i fermi.', 'We move applications and data end to end, planning every step to minimise downtime.') },
      { title: t('Ottimizzazione', 'Optimisation'), text: t('Rivediamo le infrastrutture esistenti per ridurre i costi operativi e migliorare le prestazioni.', 'We review existing infrastructure to cut operating costs and improve performance.') },
      { title: t('Sicurezza e conformità', 'Security and compliance'), text: t('Applichiamo elevati standard di sicurezza e conformità fin dalla progettazione.', 'We apply high standards of security and compliance from the design stage.') },
      { title: t('Gestione', 'Management'), text: t('Seguiamo le soluzioni nel tempo, con monitoraggio e interventi quando servono.', 'We look after solutions over time, with monitoring and action when needed.') },
    ],
    tech: ['Amazon Web Services', 'Microsoft Azure', 'Google Cloud', 'Kubernetes'],
    benefits: [
      { title: t('Un\'infrastruttura che cresce con te', 'Infrastructure that grows with you'), text: t('Le risorse aumentano o diminuiscono in base al lavoro reale.', 'Resources scale up or down with your actual workload.') },
      { title: t('Costi più prevedibili', 'More predictable costs'), text: t('Paghi ciò che usi, con una spesa che puoi leggere e pianificare.', 'You pay for what you use, with spending you can read and plan.') },
      { title: t('Prestazioni migliori', 'Better performance'), text: t('Applicazioni più veloci e disponibili anche nei momenti di picco.', 'Faster applications that stay available even at peak times.') },
      { title: t('Un unico partner', 'A single partner'), text: t('Dalla progettazione alla gestione, un solo interlocutore che conosce il tuo sistema.', 'From design to management, one point of contact who knows your system.') },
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
    lead: t("Aiutiamo i clienti a valorizzare il proprio patrimonio informativo, con strategie data-driven orientate alla competitività aziendale. Un'AI utile parte da dati ordinati.", 'We help clients make the most of their information assets, with data-driven strategies focused on business competitiveness. Useful AI starts with well-organised data.'),
    problems: [
      { title: t('Dati raccolti ma non sfruttati', 'Data collected but not used'), text: t('Gestionali, CRM e fogli di calcolo accumulano informazioni che nessuno riesce a usare davvero.', 'Management systems, CRMs and spreadsheets pile up information that nobody manages to use.') },
      { title: t('Informazioni sparse', 'Scattered information'), text: t('Gli stessi dati vivono in sistemi diversi, con versioni che non coincidono.', 'The same data lives in different systems, in versions that don\'t match.') },
      { title: t('Report fatti a mano', 'Hand-made reports'), text: t('Ore spese a copiare e incollare numeri, con il rischio di errori a ogni passaggio.', 'Hours spent copying and pasting figures, with the risk of errors at every step.') },
      { title: t('Decisioni senza numeri', 'Decisions without figures'), text: t('Si sceglie a intuito perché i dati arrivano tardi o non sono affidabili.', 'Choices rest on gut feeling because data arrives late or can\'t be trusted.') },
    ],
    activities: [
      { title: t('Strategia', 'Strategy'), text: t('Definiamo quali dati servono, a chi e per quali decisioni.', 'We define which data is needed, by whom and for which decisions.') },
      { title: t('Data pipeline', 'Data pipelines'), text: t('Costruiamo flussi scalabili, capaci di elaborare grandi volumi di dati.', 'We build scalable flows capable of processing large volumes of data.') },
      { title: t('Pulizia e trasformazione', 'Cleansing and transformation'), text: t('Puliamo, trasformiamo e arricchiamo i dati con processi ETL/ELT.', 'We cleanse, transform and enrich data with ETL/ELT processes.') },
      { title: t('Dashboard e report', 'Dashboards and reports'), text: t('Creiamo dashboard interattive che traducono i dati in indicazioni concrete.', 'We create interactive dashboards that turn data into actionable insight.') },
      { title: t('Supporto alle decisioni', 'Decision support'), text: t('Portiamo le informazioni giuste a ogni livello dell\'organizzazione.', 'We bring the right information to every level of the organisation.') },
    ],
    tech: ['ETL/ELT', 'Hadoop', t('Dashboard e report interattivi', 'Interactive dashboards and reports')],
    benefits: [
      { title: t('Decisioni basate sui dati', 'Data-driven decisions'), text: t('Numeri affidabili e aggiornati a supporto di ogni scelta.', 'Reliable, up-to-date figures behind every choice.') },
      { title: t('Informazioni per tutti', 'Information for everyone'), text: t('Ognuno vede i dati che gli servono, quando gli servono.', 'Everyone sees the data they need, when they need it.') },
      { title: t('Meno lavoro manuale', 'Less manual work'), text: t('I report si aggiornano da soli e il tempo torna alle analisi.', 'Reports update themselves and time goes back into analysis.') },
      { title: t('Pronti per l\'intelligenza artificiale', 'Ready for artificial intelligence'), text: t('Dati ordinati sono la base di ogni progetto di AI.', 'Well-organised data is the foundation of every AI project.') },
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
    lead: t("Offriamo servizi di cyber security a 360° per proteggere dati, sistemi e infrastrutture dei nostri clienti, dall'analisi del rischio al monitoraggio continuo.", "We offer end-to-end cyber security services to protect our clients' data, systems and infrastructure, from risk analysis to continuous monitoring."),
    problems: [
      { title: t('Rischi non misurati', 'Unmeasured risks'), text: t('Non è chiaro quali sistemi siano vulnerabili né quanto costerebbe un incidente.', 'It isn\'t clear which systems are vulnerable or what an incident would cost.') },
      { title: t('Policy assenti o non applicate', 'Policies missing or not enforced'), text: t('Regole di sicurezza scritte una volta e mai verificate, oppure mai scritte.', 'Security rules written once and never checked, or never written at all.') },
      { title: t('Accessi poco controllati', 'Poorly controlled access'), text: t('Account condivisi, permessi troppo ampi, utenze di chi ha lasciato l\'azienda ancora attive.', 'Shared accounts, overly broad permissions, accounts of former staff still active.') },
      { title: t('Persone non formate', 'Untrained staff'), text: t('Molti attacchi partono da un\'email o da un clic: senza consapevolezza, ogni utente è un punto debole.', 'Many attacks start with an email or a click: without awareness, every user is a weak spot.') },
    ],
    activities: [
      { title: t('Analisi del rischio', 'Risk analysis'), text: t('Valutiamo minacce e impatti e definiamo policy di sicurezza su misura.', 'We assess threats and impacts and define tailored security policies.') },
      { title: t('VAPT', 'VAPT'), text: t('Con Vulnerability Assessment e Penetration Testing cerchiamo le falle prima di chi attacca.', 'With Vulnerability Assessment and Penetration Testing we look for weaknesses before attackers do.') },
      { title: t('Identity & Access Management', 'Identity & Access Management'), text: t('Diamo a ogni persona solo gli accessi che le servono, sempre sotto controllo.', 'We give each person only the access they need, always under control.') },
      { title: t('Monitoraggio continuo', 'Continuous monitoring'), text: t('Con SIEM e SOC sorvegliamo le infrastrutture e interveniamo sugli allarmi.', 'With SIEM and SOC we watch over infrastructure and act on alerts.') },
      { title: t('Formazione', 'Training'), text: t('Rendiamo i team consapevoli dei rischi con percorsi di awareness.', 'We raise teams\' awareness of the risks with dedicated programmes.') },
    ],
    tech: ['VAPT', 'IAM', 'SIEM / SOC'],
    benefits: [
      { title: t('Rischi ridotti', 'Reduced risk'), text: t('Le vulnerabilità sono note, valutate e chiuse in ordine di priorità.', 'Vulnerabilities are known, assessed and closed in order of priority.') },
      { title: t('Accessi sotto controllo', 'Access under control'), text: t('Sai chi accede a cosa, e puoi dimostrarlo.', 'You know who accesses what, and you can prove it.') },
      { title: t('Sistemi sorvegliati', 'Systems under watch'), text: t('Le anomalie vengono individuate in tempo, non a danno fatto.', 'Anomalies are spotted in time, not after the damage is done.') },
      { title: t('Team consapevoli', 'Aware teams'), text: t('Le persone riconoscono i tentativi di attacco e sanno come comportarsi.', 'People recognise attack attempts and know how to respond.') },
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
    lead: t("Un software utile nasce da un'esigenza capita bene, non da un elenco di funzioni. Gestiamo l'intero ciclo di vita dell'applicazione: raccolta dei requisiti, progettazione, sviluppo, test, messa in produzione e, dopo, manutenzione ed evoluzione.", 'Useful software starts from a well-understood need, not from a list of features. We manage the entire application lifecycle: requirements gathering, design, development, testing, go-live and, afterwards, maintenance and evolution.'),
    problems: [
      { title: t('Gestionali lontani dal lavoro reale', 'Software that ignores how you work'), text: t('Il lavoro si adatta al software invece del contrario, tra eccezioni e soluzioni di ripiego.', 'Work bends to the software rather than the other way round, with exceptions and workarounds.') },
      { title: t('Sistemi che non dialogano', 'Systems that don\'t talk to each other'), text: t('Gli stessi dati vanno inseriti più volte in applicazioni diverse.', 'The same data has to be entered several times in different applications.') },
      { title: t('Applicazioni che invecchiano male', 'Applications that age badly'), text: t('Ogni modifica diventa lenta e costosa, e nessuno vuole più toccare il codice.', 'Every change becomes slow and costly, and nobody wants to touch the code any more.') },
      { title: t('Esperienza incoerente', 'Inconsistent experience'), text: t('Sito, web app e app mobile sembrano prodotti diversi.', 'Website, web app and mobile app feel like different products.') },
    ],
    activities: [
      { title: t('Requisiti', 'Requirements'), text: t('Analizziamo i requisiti funzionali e non funzionali, partendo dal lavoro delle persone.', 'We analyse functional and non-functional requirements, starting from how people work.') },
      { title: t('Architettura', 'Architecture'), text: t('Progettiamo con microservizi, approccio event-driven e API-first.', 'We design with microservices, event-driven and API-first approaches.') },
      { title: t('Sviluppo', 'Development'), text: t('Realizziamo applicazioni web e mobile, native e cross-platform, curando design, usabilità e prestazioni.', 'We build native and cross-platform web and mobile applications, with care for design, usability and performance.') },
      { title: t('Test', 'Testing'), text: t('Verifichiamo la qualità lungo tutto il ciclo di vita, prima di ogni rilascio.', 'We verify quality throughout the lifecycle, before every release.') },
      { title: t('Metodo agile', 'Agile method'), text: t('Lavoriamo con Scrum e Kanban, con rilasci frequenti che puoi provare.', 'We work with Scrum and Kanban, with frequent releases you can try out.') },
      { title: t('Evoluzione', 'Evolution'), text: t('Dopo il rilascio seguiamo la manutenzione e l\'evoluzione dell\'applicazione.', 'After release we look after the application\'s maintenance and evolution.') },
    ],
    tech: ['Java', 'Spring', '.NET Core', 'Node.js', 'Angular', 'React', 'Flutter', 'Android', 'Selenium (testing)'],
    benefits: [
      { title: t('Requisiti chiari', 'Clear requirements'), text: t('Prima di scrivere codice sai cosa verrà costruito e perché.', 'Before any code is written you know what will be built and why.') },
      { title: t('Rilasci iterativi', 'Iterative releases'), text: t('Vedi il software crescere e puoi correggere la rotta strada facendo.', 'You see the software grow and can adjust course along the way.') },
      { title: t('Software integrato', 'Integrated software'), text: t('Si collega ai tuoi sistemi e cresce insieme all\'azienda.', 'It connects to your systems and grows with your company.') },
      { title: t('Qualità verificata', 'Verified quality'), text: t('Il testing riduce gli errori in produzione e i costi per correggerli.', 'Testing reduces errors in production and the cost of fixing them.') },
    ],
    ctaTitle: t("Hai un'applicazione da costruire o da rifare?", 'Do you have an application to build or rebuild?'),
    related: ['devops', 'cloud-solutions', 'intelligenza-artificiale', 'data-analytics', 'timesheet-connect-cloud'],
  },
  {
    id: 'devops',
    title: t('DevOps e automazione', 'DevOps & Automation'),
    url: '/devops/',
    scene: SCENES.loop,
    summary: t('Pipeline CI/CD, infrastruttura come codice e container per rilasci più frequenti e più sicuri.', 'CI/CD pipelines, infrastructure as code and containers for more frequent, safer releases.'),
    heroTitle: t('DevOps e automazione: rilasci {più frequenti} e più sicuri.', 'DevOps & automation: {more frequent}, safer releases.'),
    lead: t("Un rilascio non dovrebbe essere un evento da temere. Aiutiamo le aziende ad adottare cultura e pratiche DevOps che automatizzano l'intero ciclo di build, test e deploy del software.", 'A release should not be something to fear. We help companies adopt DevOps culture and practices that automate the entire software build, test and deployment cycle.'),
    problems: [
      { title: t('Rilasci manuali e rischiosi', 'Manual, risky releases'), text: t('Ogni messa in produzione richiede ore, attenzione e un po\' di fortuna.', 'Every deployment takes hours, care and a bit of luck.') },
      { title: t('Ambienti diversi', 'Inconsistent environments'), text: t('Ciò che funziona in sviluppo si rompe in produzione, per differenze difficili da trovare.', 'What works in development breaks in production, due to differences that are hard to find.') },
      { title: t('Team separati', 'Siloed teams'), text: t('Chi sviluppa e chi gestisce i sistemi lavorano con obiettivi e strumenti diversi.', 'Developers and operations work with different goals and tools.') },
      { title: t('Sicurezza a fine progetto', 'Security left until the end'), text: t('I controlli arrivano tardi, quando correggere costa di più.', 'Checks come late, when fixing things costs more.') },
    ],
    activities: [
      { title: t('Pipeline CI/CD', 'CI/CD pipelines'), text: t('Automatizziamo build, test e deploy a ogni modifica del codice.', 'We automate build, test and deployment on every code change.') },
      { title: t('Infrastructure as code', 'Infrastructure as code'), text: t('Descriviamo l\'infrastruttura in codice con Terraform e Ansible: versionata e ripetibile.', 'We describe infrastructure in code with Terraform and Ansible: versioned and repeatable.') },
      { title: t('Container', 'Containers'), text: t('Pacchettizziamo e orchestriamo le applicazioni con Docker e Kubernetes.', 'We package and orchestrate applications with Docker and Kubernetes.') },
      { title: t('Automazione', 'Automation'), text: t('Eliminiamo i passaggi manuali dalle procedure di sviluppo e rilascio.', 'We remove manual steps from development and release procedures.') },
      { title: t('Collaborazione', 'Collaboration'), text: t('Avviciniamo sviluppo e operations con strumenti e pratiche comuni.', 'We bring development and operations together with shared tools and practices.') },
      { title: t('Sicurezza', 'Security'), text: t('Integriamo i controlli di sicurezza nella pipeline, fin dall\'inizio.', 'We build security checks into the pipeline from the start.') },
    ],
    tech: ['Terraform', 'Ansible', 'Docker', 'Kubernetes', t('Ambienti AWS', 'AWS environments')],
    benefits: [
      { title: t('Rilasci frequenti e sicuri', 'Frequent, safe releases'), text: t('Meno rischio operativo a ogni messa in produzione.', 'Less operational risk with every deployment.') },
      { title: t('Ambienti riproducibili', 'Reproducible environments'), text: t('Sviluppo, test e produzione si comportano allo stesso modo.', 'Development, testing and production behave the same way.') },
      { title: t('Meno lavoro ripetitivo', 'Less repetitive work'), text: t('Il tempo del team va sulle funzionalità, non sulle procedure.', 'The team\'s time goes into features, not procedures.') },
      { title: t('Sicurezza integrata', 'Built-in security'), text: t('I problemi emergono presto, quando costano meno.', 'Problems surface early, when they cost less.') },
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
    lead: t("L'intelligenza artificiale crea valore quando smette di essere un esperimento e diventa parte del lavoro quotidiano. Progettiamo e sviluppiamo soluzioni su misura che automatizzano i processi, migliorano l'efficienza operativa e aprono nuove opportunità, collegandosi ai sistemi che l'azienda usa già.", 'Artificial intelligence creates value when it stops being an experiment and becomes part of everyday work. We design and develop custom solutions that automate processes, improve operational efficiency and open up new opportunities, connecting to the systems your company already uses.'),
    problems: [
      { title: t('Attività ripetitive', 'Repetitive tasks'), text: t('Documenti da leggere, smistare e riassumere assorbono ore ogni settimana.', 'Documents to read, sort and summarise take up hours every week.') },
      { title: t('Informazioni difficili da trovare', 'Information that is hard to find'), text: t('Le risposte esistono, ma sono sparse in sistemi diversi e difficili da interrogare.', 'The answers exist, but they are scattered across systems that are hard to query.') },
      { title: t('Assistenza sovraccarica', 'Overloaded support'), text: t('Clienti e utenti aspettano risposte a domande spesso ripetute.', 'Customers and users wait for answers to questions that are often repeated.') },
      { title: t('Dati non sfruttati', 'Untapped data'), text: t('Il patrimonio informativo dell\'azienda resta fermo negli archivi.', 'The company\'s information assets sit idle in archives.') },
    ],
    stepsTitle: t('Soluzioni {su misura}', '{Tailored} solutions'),
    activities: [
      { title: t('Chatbot intelligenti', 'Intelligent chatbots'), text: t('Assistenti capaci di gestire interazioni complesse con utenti e clienti.', 'Assistants capable of handling complex interactions with users and customers.') },
      { title: t('Agenti AI', 'AI agents'), text: t('Agenti autonomi che eseguono attività articolate, prendono decisioni e si integrano con i sistemi aziendali esistenti.', 'Autonomous agents that carry out complex tasks, make decisions and integrate with existing business systems.') },
      { title: t('AI generativa e LLM', 'Generative AI and LLMs'), text: t('Large Language Models applicati ai sistemi informativi, come nel progetto SiGENERA: generazione di codice, interrogazione dei sistemi, help desk e verbalizzazione.', 'Large Language Models applied to information systems, as in the SiGENERA project: code generation, system querying, help desk and meeting minutes.') },
    ],
    tech: ['Large Language Models', 'Hadoop', ...LLM_TECHNIQUES],
    techNote: t(
      `Fine-tuning, RAG, quantizzazione e prompting avanzato sono le tecniche affrontate nel progetto SiGENERA. Strumenti e modelli usati nei progetti per i clienti: ${todo()}`,
      `Fine-tuning, RAG, quantisation and advanced prompting are the techniques explored in the SiGENERA project. Tools and models used in client projects: ${todo()}`,
    ),
    benefits: [
      { title: t('Meno lavoro manuale', 'Less manual work'), text: t('Le attività ripetitive passano all\'AI, le persone si dedicano al resto.', 'Repetitive tasks go to AI, so people can focus on the rest.') },
      { title: t('Informazioni a portata di domanda', 'Information on request'), text: t('Chiedi in linguaggio naturale e ottieni la risposta dai tuoi sistemi.', 'Ask in plain language and get the answer from your own systems.') },
      { title: t('Risposte coerenti', 'Consistent answers'), text: t('Clienti e utenti ricevono risposte rapide e uniformi.', 'Customers and users get quick, consistent answers.') },
      { title: t('Integrata nei sistemi', 'Built into your systems'), text: t('Non uno strumento isolato, ma parte dei processi che usi già.', 'Not an isolated tool, but part of the processes you already use.') },
    ],
    ctaTitle: t("Dove può aiutarti l'AI nella tua azienda?", 'Where can AI help your business?'),
    related: ['sigenera', 'data-analytics', 'timesheet-connect-cloud', 'cloud-solutions', 'blog'],
    extraAction: { to: 'sigenera', label: t('Vedi il progetto SiGENERA', 'See the SiGENERA project'), variant: 'outline' },
  },
];

export const SERVICE_IDS = SERVICES.map((s) => s.id);
export const getService = (id) => SERVICES.find((s) => s.id === id);
