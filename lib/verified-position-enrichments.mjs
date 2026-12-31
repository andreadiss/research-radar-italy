// The MUR city for these records is the funding body's office.
const verifiedWorkLocations = {
  "mur-postdoc-assignments-321529": {
    sourceUrl: "https://bandi.mur.gov.it/incarichipostdoc.php/public/fellowship/id_fellow/321529",
    verificationUrl: "https://jobs.dsi.infn.it/borseassegni/pdf/getfile.php?filename=29403.pdf",
    location: "Catania",
    region: "Sicilia"
  },
  "mur-research-assignments-321025": {
    sourceUrl: "https://bandi.mur.gov.it/incarichidiricerca.php/public/fellowship/id_fellow/321025",
    verificationUrl: "https://jobs.dsi.infn.it/borseassegni/pdf/getfile.php?filename=29373.pdf",
    location: "Lecce",
    region: "Puglia"
  },
  "mur-research-assignments-321408": {
    sourceUrl: "https://bandi.mur.gov.it/incarichidiricerca.php/public/fellowship/id_fellow/321408",
    verificationUrl: "https://jobs.dsi.infn.it/borseassegni/pdf/getfile.php?filename=29381.pdf",
    location: "Bari",
    region: "Puglia"
  }
};

const verifiedPositionEnrichments = {
  "mur-postdoc-assignments-318767": {
    verificationUrl: "https://expertise.unimi.it/resource/orgunit/5804",
    title: "Trascrittomica spaziale e riproduzione apomittica nelle piante (STAR-Plants)",
    department: "Dipartimento di Bioscienze",
    summary:
      "Ricerca nel progetto STAR-Plants sull’apomissia, con l’obiettivo di individuare regolatori genetici mediante trascrittomica spaziale e studio di linee mutanti in Hieracium e Taraxacum."
  },
  "mur-postdoc-assignments-317743": {
    verificationUrl: "https://web.uniroma1.it/trasparenza/bando/246703_ipd-01/26",
    summary:
      "L’incarico riguarda attività di ricerca e collaborazione didattica in psichiatria: corsi ECM provider Sapienza, corso integrato di Psichiatria e Psicologia Clinica e protocolli attivi in psichiatria di consultazione e nei pazienti con disturbo ossessivo-compulsivo.",
    duration: "12 mesi",
    salaryOrAmount: "€ 39.224,28 lordo dipendente",
    requirements: [
      "Titolo di Dottore di Ricerca e specializzazione di area medica in Psichiatria"
    ]
  },
  "mur-research-assignments-317744": {
    verificationUrl:
      "https://trasparenza.uniroma1.it/page/5/details/30709/ir-0226-selezione-pubblica-per-il-conferimento-di-n-1-incarico-di-ricerca-psic-04b-neuroscienze-umane-fondi-ateneo-delibere-sa-n-282026-e-cda-n-4526.html",
    summary:
      "L’incarico riguarda ricerca in psicologia clinica, forense e psicodiagnostica, con focus sulla valutazione della validità della risposta e degli stili di risposta; prevede progettazione di studi sperimentali e raccolta, gestione e analisi statistica dei dati.",
    duration: "12 mesi",
    salaryOrAmount: "€ 22.500,00 lordo dipendente",
    requirements: [
      "Titolo di Laurea Magistrale o a ciclo unico in Psicologia (LM-51), conseguito da non più di sei anni"
    ]
  },
  "mur-postdoc-assignments-318507": {
    verificationUrl:
      "https://www.unifi.it/it/ateneo/lavora-con-noi/reclutamento-bandi-di-concorso/1-incarico-post-doc-dr-12972026",
    title: "Controllo di singoli atomi di stronzio in array di pinzette ottiche",
    department: "Dipartimento di Fisica e Astronomia",
    summary:
      "Sviluppo di metodi sperimentali per controllare singoli atomi di stronzio in array di pinzette ottiche, studiare l’eccitazione verso stati di Rydberg e ottimizzare imaging e raffreddamento ottico.",
    duration: "24 mesi",
    salaryOrAmount: "€ 29.162,20 lordo dipendente annuo"
  },
  "mur-postdoc-assignments-318513": {
    verificationUrl:
      "https://www.unifi.it/it/ateneo/lavora-con-noi/reclutamento-bandi-di-concorso/1-incarico-post-doc-dr-12962026",
    title: "IA ed Extended Reality per valorizzare il patrimonio culturale",
    department: "Dipartimento di Ingegneria Civile e Ambientale",
    summary:
      "Sviluppo e sperimentazione di metodologie basate su intelligenza artificiale ed Extended Reality per comunicare e valorizzare il patrimonio culturale, inclusi MOOC su Moodle 5 nel progetto CHEDAR.",
    duration: "24 mesi",
    salaryOrAmount: "€ 29.162,20 lordo dipendente annuo"
  },
  "mur-research-contracts-318504": {
    verificationUrl:
      "https://www.unifi.it/it/ateneo/lavora-con-noi/reclutamento-bandi-di-concorso/2-contratti-di-ricerca-dr-12982026",
    title: "Modelli ad agenti per le decisioni di iscrizione universitaria (AMUSED)",
    department: "Dipartimento di Scienze per l’Economia e l’Impresa",
    summary:
      "Ricerca nel progetto FIS AMUSED sulle decisioni di iscrizione universitaria e sulle dinamiche dei sistemi educativi, con analisi di politiche per accesso all’università, partecipazione all’istruzione terziaria e mobilità sociale.",
    duration: "24 mesi",
    salaryOrAmount: "€ 40.197,03 lordo dipendente annuo"
  },
  "mur-research-contracts-318506": {
    verificationUrl:
      "https://www.unifi.it/it/ateneo/lavora-con-noi/reclutamento-bandi-di-concorso/2-contratti-di-ricerca-dr-12982026",
    title: "Modelli ad agenti per le decisioni di iscrizione universitaria (AMUSED)",
    department: "Dipartimento di Scienze per l’Economia e l’Impresa",
    summary:
      "Ricerca nel progetto FIS AMUSED sulle decisioni di iscrizione universitaria e sulle dinamiche dei sistemi educativi, con analisi di politiche per accesso all’università, partecipazione all’istruzione terziaria e mobilità sociale.",
    duration: "24 mesi",
    salaryOrAmount: "€ 40.197,03 lordo dipendente annuo"
  },
  "mur-research-contracts-318505": {
    verificationUrl:
      "https://www.unifi.it/it/ateneo/lavora-con-noi/reclutamento-bandi-di-concorso/1-contratto-di-ricerca-dr-13002026",
    title: "Analisi avanzata di segnali e immagini biomediche multimodali",
    department: "Dipartimento di Fisica e Astronomia",
    summary:
      "Sviluppo e validazione di metodi avanzati per elaborare dati biomedici multimodali, con particolare attenzione a imaging ottico da microscopia avanzata e segnali fisiologici, neurofisiologici e comportamentali.",
    duration: "24 mesi",
    salaryOrAmount: "€ 29.162,20 lordo dipendente annuo"
  },
  "mur-research-contracts-318761": {
    verificationUrl: "https://drive.google.com/file/d/1-Vn-ytsl0oxxpHqvjCsB2lZ_qx8XyMUX/view",
    title: "Biosensori per rilevare gli strigolattoni nelle piante sotto stress abiotico",
    department: "Dipartimento di Scienze Agrarie, Forestali e Alimentari",
    summary:
      "Sviluppo e ottimizzazione di biosensori degli strigolattoni in piante modello e pomodoro per studiare le risposte a stress idrico, osmotico e termico e a trattamenti chimici.",
    duration: "24 mesi"
  },
  "mur-research-contracts-318762": {
    verificationUrl: "https://drive.google.com/file/d/1-Vn-ytsl0oxxpHqvjCsB2lZ_qx8XyMUX/view",
    title: "Dati multisensore di Osservazione della Terra per il monitoraggio agroforestale",
    department: "Dipartimento di Scienze Agrarie, Forestali e Alimentari",
    summary:
      "Metodologie per integrare dati ottici, radar, termografici e fotogrammetrici nel monitoraggio agroforestale, con analisi e riduzione delle incertezze di misura.",
    duration: "24 mesi"
  },
  "mur-research-contracts-318763": {
    verificationUrl: "https://drive.google.com/file/d/1el-tIs2qKYOEqGqoxyldmvQ5EAhKo5R5/view",
    title: "Qualità tecnologica e salutistica nelle filiere cerealicole",
    department: "Dipartimento di Scienze Agrarie, Forestali e Alimentari",
    summary:
      "Strategie agronomiche e di filiera per migliorare la qualità tecnologica e salutistica dei cereali nell’ambito del progetto Langhe&OltrePO.",
    duration: "24 mesi"
  },
  "mur-research-contracts-318764": {
    verificationUrl: "https://drive.google.com/file/d/1el-tIs2qKYOEqGqoxyldmvQ5EAhKo5R5/view",
    title: "Sistemi colturali cerealicoli rigenerativi a residuo zero",
    department: "Dipartimento di Scienze Agrarie, Forestali e Alimentari",
    summary:
      "Studio e sviluppo di sistemi colturali cerealicoli rigenerativi a residuo zero nell’ambito del progetto ZeroRes.",
    duration: "24 mesi"
  },
  "mur-research-contracts-318765": {
    verificationUrl: "https://drive.google.com/file/d/1_hABZE2PrVMLImlY1AAd8ivEuC0YuR5w/view",
    title: "Biodiversità animale nelle risaie e nelle zone umide associate",
    department: "Dipartimento di Scienze della Vita e Biologia dei Sistemi",
    summary:
      "Monitoraggio della biodiversità animale negli agroecosistemi risicoli e nelle zone umide associate, usando uccelli e lepidotteri come indicatori ecologici.",
    duration: "24 mesi"
  },
  "mur-postdoc-assignments-318768": {
    verificationUrl: "https://drive.google.com/file/d/1GCM550nn7oRxC1f0aBFqKsGPlhZ2kfWr/view",
    title: "Trasferimenti di energia nelle onde interne oceaniche",
    department: "Dipartimento di Fisica",
    summary:
      "Sviluppo di tecniche analitiche e numeriche per studiare i trasferimenti di energia nelle onde interne oceaniche, con modelli ridotti basati anche su machine learning.",
    duration: "12 mesi"
  },
  "mur-postdoc-assignments-318769": {
    verificationUrl: "https://drive.google.com/file/d/1GCM550nn7oRxC1f0aBFqKsGPlhZ2kfWr/view",
    title: "Nocciolo Tonda Gentile più resistente agli stress",
    department: "Dipartimento di Scienze Agrarie, Forestali e Alimentari",
    summary:
      "Sviluppo di linee di nocciolo Tonda Gentile più tolleranti agli stress biotici e abiotici mediante individuazione dei geni bersaglio e tecniche CRISPR/Cas9.",
    duration: "12 mesi"
  },
  "mur-postdoc-assignments-318771": {
    verificationUrl: "https://drive.google.com/file/d/1GCM550nn7oRxC1f0aBFqKsGPlhZ2kfWr/view",
    title: "Conservazione e monitoraggio dei funghi nel progetto FunDive",
    department: "Dipartimento di Scienze della Vita e Biologia dei Sistemi",
    summary:
      "Conservazione e monitoraggio dei funghi con scienza cittadina e sequenziamento di campioni tipo, valutando anche gli effetti del clima e dei carichi di azoto.",
    duration: "12 mesi"
  },
  "mur-postdoc-assignments-318772": {
    verificationUrl: "https://drive.google.com/file/d/1GCM550nn7oRxC1f0aBFqKsGPlhZ2kfWr/view",
    title: "Fonti greco-latine per una nuova edizione di Crisippo",
    department: "Dipartimento di Studi Storici",
    summary:
      "Selezione, ricostruzione e interpretazione filosofica delle fonti greco-latine per una nuova edizione di Crisippo di Soli, con particolare attenzione alla logica.",
    duration: "18 mesi"
  },
  "mur-postdoc-assignments-318773": {
    verificationUrl: "https://drive.google.com/file/d/18DbTwyljiSxwXJjEIaXrNcU3WQRT3h50/view",
    title: "Accesso multilingue alla giurisprudenza europea con ECLI e IA",
    department: "Dipartimento di Giurisprudenza",
    summary:
      "Studio giuridico e regolatorio dell’accessibilità della giurisprudenza europea e sviluppo di ricerca multilingue con ECLI, NLP, indicizzazione semantica e traduzione assistita da IA.",
    duration: "12 mesi"
  }
};

// 17 Dec: work sites from the MUR description or the university's own call.
// Do not carry corrections forward after the source evidence changes.
const verifiedCalls = {
  // 29 Dec: UniBo DISI calls, arts. 1 and 4; preserve title and research text.
  "mur-research-contracts-322160": {
    "expected": {
      verificationUrl: undefined,
      "title": "Procedura di valutazione comparativa per n. 1 contratto di ricerca - Dipartimento di Informatica - Scienza e Ingegneria",
      "institution": "Università di Bologna",
      "department": "Da bando ufficiale",
      "positionType": "Contratto di ricerca",
      "location": "Bologna",
      "region": "Emilia-Romagna",
      "discipline": "Ingegneria, informatica e AI",
      "ssd": "IINF-05/A - Sistemi di elaborazione delle informazioni",
      "gsd": "09/IINF-05 - SISTEMI DI ELABORAZIONE DELLE INFORMAZIONI",
      "summary": "Titolo del progetto: “Intelligent and human-friendly robotic Systems for susTainable flexible and smARt packaging lines - I-STAR” - Il contratto di ricerca si inserisce nel progetto I-STAR, finalizzato allo sviluppo di una nuova generazione di macchine e linee produttive per il packaging flessibile basate su sistemi robotici autonomi e intelligenti. Il progetto mira a superare i tradizionali approcci di automazione...",
      "deadline": "2027-01-04",
      "publishedAt": "2026-12-17",
      "sourceUrl": "https://bandi.mur.gov.it/contrattidiricerca.php/public/fellowship/id_fellow/322160",
      "salaryOrAmount": "29.162 Euro",
      "duration": "24 mesi"
    },
    "fields": {
      "department": "Dipartimento di Informatica - Scienza e Ingegneria",
      "verificationUrl": "https://bandi.unibo.it/s/apos7/procedura-di-valutazione-comparativa-per-titoli-e-colloquio-per-il-conferimento-di-n-1-contratto-di-ricerca-presso-il-dipartimento-di-informatica-scienza-e-ingegneria-ssd-iinf-05-a-gsd-09-iinf-05-cod-pica-contratti2026-64"
    },
    "deadlineTime": "12:00"
  },
  "mur-postdoc-assignments-322047": {
    "expected": {
      verificationUrl: undefined,
      "title": "Procedura di valutazione comparativa per n. 1 incarico post-doc - Dipartimento di Informatica - Scienza e Ingegneria",
      "institution": "Università di Bologna",
      "department": "Da bando ufficiale",
      "positionType": "Postdoc",
      "location": "Bologna",
      "region": "Emilia-Romagna",
      "discipline": "Ingegneria, informatica e AI",
      "ssd": "IINF-05/A - Sistemi di elaborazione delle informazioni",
      "gsd": "09/IINF-05 - SISTEMI DI ELABORAZIONE DELLE INFORMAZIONI",
      "summary": "Titolo del progetto: “Transfer and Federated Learning for HPC Monitoring and Optimization (SEANERGYS)”. L’attività di ricerca svilupperà metodi avanzati di transfer learning e federated learning per il rilevamento di anomalie, la manutenzione predittiva e l’ottimizzazione energetica in ambienti di High-Performance Computing...Omissis.",
      "deadline": "2026-12-29",
      "publishedAt": "2026-12-15",
      "sourceUrl": "https://bandi.mur.gov.it/incarichipostdoc.php/public/fellowship/id_fellow/322047",
      "salaryOrAmount": "29.162 Euro",
      "duration": "12 mesi"
    },
    "fields": {
      "department": "Dipartimento di Informatica - Scienza e Ingegneria",
      "verificationUrl": "https://bandi.unibo.it/s/apos7/procedura-di-valutazione-comparativa-per-titoli-e-colloquio-per-il-conferimento-di-n-1-incarico-post-doc-presso-il-dipartimento-di-informatica-scienza-e-ingegneria-ssd-iinf-05-a-gsd-09-iinf-05-cod-pica-incarichipd2026-94"
    },
    "deadlineTime": "12:00"
  },
  "mur-research-contracts-322445": {
    "expected": {
      "title": "Sviluppo di soluzioni biosostenibili per la protezione e il consolidamento di manufatti lignocellulosici e litoidi",
      "institution": "Università di Parma",
      "department": "Dipartimento di Scienze Chimiche, della Vita e della Sostenibilità Ambientale",
      "positionType": "Contratto di ricerca",
      "location": "Parma e Trento",
      "region": "Emilia-Romagna",
      "discipline": "Matematica, fisica e chimica",
      "ssd": "CHEM-06/A - Fondamenti chimici delle tecnologie",
      "gsd": "03/CHEM-06 - FONDAMENTI CHIMICI DELLE TECNOLOGIE",
      "summary": "Preparazione e caratterizzazione di nanosistemi bioispirati e materiali ibridi per proteggere e consolidare manufatti in legno e pietra; studio di schermi ceramici stampati in 3D con l’Università di Trento.",
      "deadline": "2027-01-07",
      "publishedAt": "2026-12-21",
      "sourceUrl": "https://bandi.mur.gov.it/contrattidiricerca.php/public/fellowship/id_fellow/322445",
      "salaryOrAmount": "Da bando ufficiale",
      "duration": "Da bando ufficiale",
      verificationUrl: undefined
    },
    "fields": {
      "duration": "24 mesi",
      "verificationUrl": "https://www.unipr.it/sites/default/files/2026-12/2026cdr015%20Bando%20di%20selezione-prot.pdf"
    },
    "deadlineTime": "23:59"
  },
  // Sapienza: 27 Dec intake. Exact MUR call + independent university evidence.
  "mur-postdoc-assignments-322578": {
    "expected": {
      "title": "Analisi integrata e correzione genetica delle disfunzioni immunitarie nell'agammaglobulinemia legata al cromosoma X (XLA)",
      "institution": "Sapienza Università di Roma",
      "department": "Dipartimento di Medicina molecolare",
      "positionType": "Postdoc",
      "location": "Roma",
      "region": "Lazio",
      "discipline": "Medicina e salute",
      "ssd": "MEDS-02/A - Patologia generale",
      "gsd": "06/MEDS-02 - PATOLOGIA GENERALE E PATOLOGIA CLINICA",
      "summary": "Studio del ruolo di BTK nella maturazione e funzione delle cellule NK in pazienti con XLA, mediante sequenziamento dell’RNA a singola cellula e modelli murini.",
      "deadline": "2027-01-22",
      "publishedAt": "2026-12-23",
      "sourceUrl": "https://bandi.mur.gov.it/incarichipostdoc.php/public/fellowship/id_fellow/322578",
      "salaryOrAmount": "Da bando ufficiale",
      "duration": "Da bando ufficiale",
      verificationUrl: undefined
    },
    "fields": {
      "duration": "12 mesi",
      "verificationUrl": "https://trasparenza.uniroma1.it/download/2904837.html"
    },
    "deadlineTime": "23:59"
  },
  "mur-research-assignments-322587": {
    "expected": {
      "title": "Sviluppo, modellazione e ottimizzazione di sistemi energetici integrati multivettore",
      "institution": "Sapienza Università di Roma",
      "department": "Dipartimento di Ingegneria elettrica ed energetica",
      "positionType": "Incarico di ricerca",
      "location": "Roma",
      "region": "Lazio",
      "discipline": "Ingegneria, informatica e AI",
      "ssd": "IIND-07/B - Fisica tecnica ambientale",
      "gsd": "09/IIND-07 - FISICA TECNICA E INGEGNERIA NUCLEARE",
      "summary": "Analisi tecnico-economica di sistemi energetici con fonti rinnovabili, tecnologie Power-to-X, combustibili sintetici e accumulo, per studiarne flessibilità ed efficienza.",
      "deadline": "2027-01-22",
      "publishedAt": "2026-12-23",
      "sourceUrl": "https://bandi.mur.gov.it/incarichidiricerca.php/public/fellowship/id_fellow/322587",
      "salaryOrAmount": "Da bando ufficiale",
      "duration": "Da bando ufficiale",
      verificationUrl: undefined
    },
    "fields": {
      "duration": "24 mesi",
      "verificationUrl": "https://trasparenza.uniroma1.it/download/2905009.html"
    },
    "deadlineTime": "23:59"
  },
  "mur-postdoc-assignments-322589": {
    "expected": {
      "title": "studio, progettazione, analisi e implementazione e la replicabilità delle comunità energetiche rinnovabili.",
      "institution": "Sapienza Università di Roma",
      "department": "Dipartimento di Ingegneria elettrica ed energetica",
      "positionType": "Postdoc",
      "location": "Roma",
      "region": "Lazio",
      "discipline": "Ingegneria, informatica e AI",
      "ssd": "IIND-07/B - Fisica tecnica ambientale",
      "gsd": "09/IIND-07 - FISICA TECNICA E INGEGNERIA NUCLEARE",
      "summary": "Sviluppo di metodi tecnici, economici e organizzativi per comunità energetiche rinnovabili replicabili, con coinvolgimento degli attori territoriali e rafforzamento delle capacità locali.",
      "deadline": "2027-01-22",
      "publishedAt": "2026-12-23",
      "sourceUrl": "https://bandi.mur.gov.it/incarichipostdoc.php/public/fellowship/id_fellow/322589",
      "salaryOrAmount": "Da bando ufficiale",
      "duration": "Da bando ufficiale",
      verificationUrl: undefined
    },
    "fields": {
      "duration": "12 mesi",
      "verificationUrl": "https://trasparenza.uniroma1.it/download/2905037.html"
    },
    "deadlineTime": "23:59"
  },
  // UNIMORE: 26 Dec evening intake, art. 1 of each distinct call.
  "mur-research-contracts-322453": {
    "expected": {
      "title": "Codice bando PICA CDR-2026-017 Promuovere lo sviluppo professionale degli insegnanti",
      "institution": "Unimore",
      "department": "Dipartimento di Educazione e Scienze Umane",
      "positionType": "Contratto di ricerca",
      "location": "Reggio Emilia",
      "region": "Emilia-Romagna",
      "discipline": "Filosofia, storia, lingue e pedagogia",
      "ssd": "PAED-02/A - Didattica e pedagogia speciale",
      "gsd": "11/PAED-02 - RICERCA EDUCATIVA: DIDATTICA, PEDAGOGIA SPECIALE E PEDAGOGIA SPERIMENTALE",
      "summary": "Sviluppo di percorsi per la formazione iniziale e in servizio degli insegnanti, dalla scuola dell’infanzia alla secondaria superiore; valutazione dell’efficacia con metodi qualitativi e quantitativi.",
      "deadline": "2027-01-13",
      "publishedAt": "2026-12-22",
      "sourceUrl": "https://bandi.mur.gov.it/contrattidiricerca.php/public/fellowship/id_fellow/322453",
      "salaryOrAmount": "Da bando ufficiale",
      "duration": "Da bando ufficiale",
      verificationUrl: undefined
    },
    "fields": {
      "duration": "24 mesi",
      "verificationUrl": "https://www.unimo.it/sites/default/files/2026-12/bando%20CdR%20Prof.%20BERTOLINI%20CDR-2026-017.pdf"
    },
    "deadlineTime": "13:00"
  },
  "mur-research-contracts-322546": {
    "expected": {
      "title": "Codice bando PICA CDR-2026-018 Syntax out of Africa. Deep history through human grammars (DHisGram)",
      "institution": "Unimore",
      "department": "Dipartimento di Comunicazione ed Economia",
      "positionType": "Contratto di ricerca",
      "location": "Reggio Emilia",
      "region": "Emilia-Romagna",
      "discipline": "Economia, diritto e politica",
      "ssd": "ECON-02/A - Politica economica",
      "gsd": "13/ECON-02 - POLITICA ECONOMICA",
      "summary": "Mappatura delle lingue native e analisi dei contesti socioeconomici in Ecuador, Bolivia e Messico; confronto delle distanze linguistiche con indicatori di sviluppo.",
      "deadline": "2027-01-11",
      "publishedAt": "2026-12-23",
      "sourceUrl": "https://bandi.mur.gov.it/contrattidiricerca.php/public/fellowship/id_fellow/322546",
      "salaryOrAmount": "Da bando ufficiale",
      "duration": "Da bando ufficiale",
      verificationUrl: undefined
    },
    "fields": {
      "duration": "24 mesi",
      "verificationUrl": "https://www.unimo.it/sites/default/files/2026-12/bando%20CdR%20Prof.%20GUARDIANO%20CDR-2026_018.pdf"
    },
    "deadlineTime": "13:00"
  },
  "mur-research-contracts-322547": {
    "expected": {
      "title": "Codice bando PICA CDR-2026-019 Piattaforme digitali e lavoro di cura: modelli organizzativi, qualificazione dei rapporti e tutela del lavoro nella trasformazione digitale dei servizi alla persona",
      "institution": "Unimore",
      "department": "Dipartimento di Economia \"Marco Biagi\"",
      "positionType": "Contratto di ricerca",
      "location": "Modena",
      "region": "Emilia-Romagna",
      "discipline": "Economia, diritto e politica",
      "ssd": "GIUR-04/A - Diritto del lavoro",
      "gsd": "12/GIUR-04 - DIRITTO DEL LAVORO",
      "summary": "Analisi giuridica dei rapporti di lavoro nei servizi di cura intermediati da piattaforme digitali, dei modelli organizzativi e delle tutele, anche in prospettiva comparata europea.",
      "deadline": "2027-01-13",
      "publishedAt": "2026-12-23",
      "sourceUrl": "https://bandi.mur.gov.it/contrattidiricerca.php/public/fellowship/id_fellow/322547",
      "salaryOrAmount": "Da bando ufficiale",
      "duration": "Da bando ufficiale",
      verificationUrl: undefined
    },
    "fields": {
      "duration": "24 mesi",
      "verificationUrl": "https://www.unimo.it/sites/default/files/2026-12/bando%20CdR%20Prof.%20TIRABOSCHI%20CDR-2026-019.pdf"
    },
    "deadlineTime": "13:00"
  },
  "mur-research-contracts-322548": {
    "expected": {
      "title": "Codice bando PICA CDR-2026-020 Motori elettrici ad elevate performance per sistemi di trasporto più sostenibili",
      "institution": "Unimore",
      "department": "Dipartimento di Ingegneria \"Enzo Ferrari\"",
      "positionType": "Contratto di ricerca",
      "location": "Modena",
      "region": "Emilia-Romagna",
      "discipline": "Ingegneria, informatica e AI",
      "ssd": "IIND-08/A - Convertitori, macchine e azionamenti elettrici",
      "gsd": "09/IIND-08 - INGEGNERIA DELL'ENERGIA ELETTRICA",
      "summary": "Studio di avvolgimenti preformati in alluminio per motori elettrici ad alta velocità, con analisi delle proprietà dei materiali e modellazione multifisica, anche in condizioni criogeniche.",
      "deadline": "2027-01-11",
      "publishedAt": "2026-12-23",
      "sourceUrl": "https://bandi.mur.gov.it/contrattidiricerca.php/public/fellowship/id_fellow/322548",
      "salaryOrAmount": "Da bando ufficiale",
      "duration": "Da bando ufficiale",
      verificationUrl: undefined
    },
    "fields": {
      "duration": "24 mesi",
      "verificationUrl": "https://www.unimore.it/sites/default/files/2026-12/bando%20CdR%20Prof.%20BARATER%20CDR-2026-020.pdf"
    },
    "deadlineTime": "13:00"
  },
  // Tor Vergata: 26 Dec editorial intake. No carry-over after a source change.
  "mur-research-contracts-322567": {
    "expected": {
      "title": "Modelli data-driven per lo Space Weather: stima della densità termosferica (THERMO-GBR) e rivelazione di flare e CME nel progetto ASI SWIPE",
      "institution": "Università degli Studi di Roma Tor Vergata",
      "department": "Dipartimento di Fisica",
      "positionType": "Contratto di ricerca",
      "location": "Roma",
      "region": "Lazio",
      "discipline": "Matematica, fisica e chimica",
      "ssd": "PHYS-05/A - Astrofisica, cosmologia e scienza dello spazio",
      "gsd": "02/PHYS-05 - ASTROFISICA E COSMOLOGIA, FISICA DELLO SPAZIO, DELLA TERRA E DEL CLIMA",
      "summary": "Sviluppo e verifica di modelli per stimare la resistenza atmosferica sui satelliti in orbita bassa e individuare brillamenti solari ed espulsioni di massa coronale.",
      "deadline": "2027-01-07",
      "publishedAt": "2026-12-23",
      "sourceUrl": "https://bandi.mur.gov.it/contrattidiricerca.php/public/fellowship/id_fellow/322567",
      "salaryOrAmount": "Da bando ufficiale",
      "duration": "Da bando ufficiale",
      verificationUrl: undefined
    },
    "fields": {
      "duration": "24 mesi",
      "verificationUrl": "https://pica.cineca.it/uniroma2/cr20260123/file/CR20260123_bando_Dipartimento_Fisica_Prof_Del_Moro_Telespazio_SpA_n202621296_SWIPE.pdf"
    },
    "deadlineTime": "23:59"
  },
  "mur-research-contracts-322568": {
    "expected": {
      "title": "Analisi dati e modelli per l’esperimento ASI AUDIO Evolution, anche con utilizzo di tecniche Deep Learning Machine",
      "institution": "Università degli Studi di Roma Tor Vergata",
      "department": "Dipartimento di Fisica",
      "positionType": "Contratto di ricerca",
      "location": "Roma",
      "region": "Lazio",
      "discipline": "Matematica, fisica e chimica",
      "ssd": "PHYS-06/A - Fisica per le scienze della vita, l'ambiente e i beni culturali",
      "gsd": "02/PHYS-06 - FISICA PER LE SCIENZE DELLA VITA, L'AMBIENTE E I BENI CULTURALI, DIDATTICA E STORIA DELLA FISICA",
      "summary": "Analisi di segnali acustici dell’orecchio per stimare senza procedure invasive come varia la pressione intracranica degli astronauti in microgravità.",
      "deadline": "2027-01-12",
      "publishedAt": "2026-12-23",
      "sourceUrl": "https://bandi.mur.gov.it/contrattidiricerca.php/public/fellowship/id_fellow/322568",
      "salaryOrAmount": "Da bando ufficiale",
      "duration": "Da bando ufficiale",
      verificationUrl: undefined
    },
    "fields": {
      "duration": "24 mesi",
      "verificationUrl": "https://pica.cineca.it/uniroma2/cr20260330/file/CR20260330_bando_contratto_ricerca_Dip_Fisica_Prof_Moleti_ASI_Accordo_attuativo.pdf"
    },
    "deadlineTime": "23:59"
  },
  "mur-research-contracts-322569": {
    "expected": {
      "title": "L’uso sociale della carta in Egitto tra X e XI secolo: i frammenti iscritti dagli scavi di Istabl’ Antar, Fustat",
      "institution": "Università degli Studi di Roma Tor Vergata",
      "department": "Dipartimento di Storia, Patrimonio culturale, Formazione e Società",
      "positionType": "Contratto di ricerca",
      "location": "Roma",
      "region": "Lazio",
      "discipline": "Filosofia, storia, lingue e pedagogia",
      "ssd": "STAA-01/L - Lingua e letteratura araba",
      "gsd": "10/STAA-01 - CULTURE E LINGUE ANTICHE E MODERNE DELL'AFRICA E DELL'ASIA OCCIDENTALE E CENTRALE",
      "summary": "Trascrizione e classificazione di oltre mille frammenti inediti per ricostruire chi usava la carta, e per quali scopi, mentre sostituiva il papiro in Egitto.",
      "deadline": "2027-01-07",
      "publishedAt": "2026-12-23",
      "sourceUrl": "https://bandi.mur.gov.it/contrattidiricerca.php/public/fellowship/id_fellow/322569",
      "salaryOrAmount": "Da bando ufficiale",
      "duration": "Da bando ufficiale",
      verificationUrl: undefined
    },
    "fields": {
      "duration": "24 mesi",
      "verificationUrl": "https://pica.cineca.it/uniroma2/cr20260331/file/CR2026031_bando_conferimento_contratto_ricerca_Prof_ssa_Alessandra_Molinari_MUR_FIS.pdf"
    },
    "deadlineTime": "23:59"
  },
  "mur-research-assignments-322573": {
    "expected": {
      "title": "Celle solari e moduli a perovskite flessibili per applicazioni in ambito spaziale",
      "institution": "Università degli Studi di Roma Tor Vergata",
      "department": "Dipartimento di Ingegneria Elettronica",
      "positionType": "Incarico di ricerca",
      "location": "Roma",
      "region": "Lazio",
      "discipline": "Ingegneria, informatica e AI",
      "ssd": "IINF-01/A - Elettronica",
      "gsd": "09/IINF-01 - ELETTRONICA",
      "summary": "Il progetto Jump Into Space prevede di fabbricare celle e moduli fotovoltaici flessibili e studiarne le caratteristiche per l’uso nello spazio.",
      "deadline": "2027-01-07",
      "publishedAt": "2026-12-23",
      "sourceUrl": "https://bandi.mur.gov.it/incarichidiricerca.php/public/fellowship/id_fellow/322573",
      "salaryOrAmount": "Da bando ufficiale",
      "duration": "Da bando ufficiale",
      verificationUrl: undefined
    },
    "fields": {
      "duration": "24 mesi",
      "verificationUrl": "https://pica.cineca.it/uniroma2/ir202654/file/IR202654_bando_incarico_di_ricerca_Dip_Ingegneria_Elettronica_Prof_ssa_Br.pdf"
    },
    "deadlineTime": "23:59"
  },
  "mur-research-assignments-322574": {
    "expected": {
      "title": "GENERA (Genoma mEdiciNa pERsonalizzatA) Mappatura genomica, medicina predittiva e personalizzata di malattie genetiche complesse (cardiovascolari, neurologiche, oncologiche)",
      "institution": "Università degli Studi di Roma Tor Vergata",
      "department": "Dipartimento di Biomedicina e Prevenzione",
      "positionType": "Incarico di ricerca",
      "location": "Roma",
      "region": "Lazio",
      "discipline": "Medicina e salute",
      "ssd": "MEDS-01/A - Genetica medica",
      "gsd": "06/MEDS-01 - GENETICA MEDICA",
      "summary": "Sviluppo di metodi comuni per raccogliere, archiviare e analizzare dati clinici e genomici in una rete nazionale dedicata alla medicina personalizzata.",
      "deadline": "2027-01-07",
      "publishedAt": "2026-12-23",
      "sourceUrl": "https://bandi.mur.gov.it/incarichidiricerca.php/public/fellowship/id_fellow/322574",
      "salaryOrAmount": "Da bando ufficiale",
      "duration": "Da bando ufficiale",
      verificationUrl: undefined
    },
    "fields": {
      "duration": "12 mesi",
      "verificationUrl": "https://pica.cineca.it/uniroma2/ir202655/file/IR202655_bando_incarico_di_ricerca_Dip_Biomedicina_Prevenzione_Prof_Novelli_Miistero_Salute_GENERA.pdf"
    },
    "deadlineTime": "23:59"
  },
  // 25 Dec: the UniBo notice Rep. 7600/2026 corrects the wrong MUR department in the title.

  "mur-postdoc-assignments-322054": {
    "expected": {
      "title": "Procedura di valutazione comparativa per n. 1 incarico post-doc - Dipartimento di Fisica e Astronomia “Augusto Righi”",
      "institution": "Università di Bologna",
      "department": "Da bando ufficiale",
      "positionType": "Postdoc",
      "location": "Bologna",
      "region": "Emilia-Romagna",
      "discipline": "Architettura, design e territorio",
      "ssd": "CEAR-08/D - Design",
      "gsd": "08/CEAR-08 - DESIGN, TECNOLOGIA DELL'ARCHITETTURA, ARCHITETTURA TECNICA E GESTIONE DELL'AMBIENTE COSTRUITO",
      "publishedAt": "2026-12-15",
      "deadline": "2026-12-29",
      "salaryOrAmount": "29.162 Euro",
      "duration": "24 mesi",
      "summary": "Titolo del progetto: “Innovazione, competitività e Advanced Design nei contesti estremi: nuove forme di conoscenza, ricerca e azione”. Il/La titolare dell’incarico si occuperà di interpretare il design come strumento per dare forma a narrazioni collettive, promuovendo collaborazioni intersettoriali tra diversi attori e nell’ambito di iniziative già esistenti a scala europea etra i partner del progetto. Le attività c...",
      "sourceUrl": "https://bandi.mur.gov.it/incarichipostdoc.php/public/fellowship/id_fellow/322054",
      "verificationUrl": undefined
    },
    "fields": {
      "title": "Procedura di valutazione comparativa per n. 1 incarico post-doc presso il Dipartimento di Architettura – SSD CEAR-08/D – PICA incarichipd2026-96",
      "department": "Dipartimento di Architettura",
      "summary": "Nel progetto Horizon Europe UNEXTRA, ricerca su come il design può rafforzare innovazione e resilienza in contesti in transizione. Elaborazione di una Design Agenda, collaborazione tra settori e diffusione dei risultati della ricerca.",
      "requirements": [
        "Dottorato di ricerca o equivalente conseguito entro la scadenza; consultare le incompatibilità e i criteri del bando."
      ],
      "verificationUrl": "https://bandi.unibo.it/s/apos7/procedura-di-valutazione-comparativa-per-titoli-e-colloquio-per-il-conferimento-di-n-1-incarico-post-doc-presso-il-dipartimento-di-architettura-ssd-cear-08-d-gsd-08-cear-08-cod-pica-incarichipd2026-96"
    },
    "deadlineTime": "12:00"
  },
  // 24 Dec 2026: guarded corrections from the latest imported batch and two date discrepancies.

  "mur-research-contracts-322077": {
    "expected": {
      "title": "n. 1 contratto di ricerca art. 22 L. 240/2010 - 2026CR16",
      "institution": "Università degli Studi di Padova",
      "department": "Da bando ufficiale",
      "positionType": "Contratto di ricerca",
      "location": "Padova",
      "region": "Veneto",
      "discipline": "Medicina e salute",
      "ssd": "MEDS-02/A - Patologia generale",
      "gsd": "06/MEDS-02 - PATOLOGIA GENERALE E PATOLOGIA CLINICA",
      "publishedAt": "2026-12-21",
      "deadline": "2027-01-15",
      "salaryOrAmount": "Da bando ufficiale",
      "duration": "Da bando ufficiale",
      "summary": "Bando di selezione per il conferimento di n. 1 contratto di ricerca, ai sensi dell’art. 22 della Legge 30 dicembre 2010 – 2026CR16",
      "sourceUrl": "https://bandi.mur.gov.it/contrattidiricerca.php/public/fellowship/id_fellow/322077",
      "verificationUrl": undefined
    },
    "fields": {
      "department": "Dipartimento di Scienze Chirurgiche Oncologiche e Gastroenterologiche (DiSCOG)",
      "duration": "24 mesi",
      "summary": "Caratterizzazione del microambiente del carcinoma mammario triplo negativo in fase precoce mediante trascrittomica spaziale e immunofenotipizzazione proteica multiplex; analisi delle popolazioni cellulari e della risposta alla terapia neoadiuvante.",
      "requirements": [
        "Dottorato di ricerca o equivalente; ammessi anche iscritti all’ultimo anno con conseguimento previsto entro sei mesi dalla pubblicazione del bando."
      ],
      "verificationUrl": "https://www.unipd.it/procedura-2026CR16"
    },
    "deadlineTime": "13:00"
  },
  "mur-research-assignments-322385": {
    "expected": {
      "title": "Next-GoProFor - Strumenti di Nuova Generazione per il Ripristino degli Habitat Forestali e la Selvicoltura Più Vicina alla Natura",
      "institution": "Università degli Studi di Padova - Dipartimento TESAF",
      "department": "Da bando ufficiale",
      "positionType": "Incarico di ricerca",
      "location": "Legnaro",
      "region": "Veneto",
      "discipline": "Ambiente, agraria e veterinaria",
      "ssd": "AGRI-03/B - Selvicoltura, pianificazione ed ecologia forestale",
      "gsd": "07/AGRI-03 - SCIENZE E TECNOLOGIE DEI SISTEMI ARBOREI E FORESTALI",
      "publishedAt": "2026-12-21",
      "deadline": "2027-01-11",
      "salaryOrAmount": "25.000 Euro",
      "duration": "24",
      "summary": "LIFE Next-GoProFor migliora lo stato di conservazione degli habitat forestali della rete Natura 2000 applicando la silvicoltura “Closer-to-Nature” (CNF) e creando strumenti replicabili in tutta Europa. Il progetto opera in quattro Living Lab italiani (Val di Susa, Montagna Pistoiese, Monte Catria, Serra San Bruno), coprendo 4.700 ettari di habitat in condizioni precarie (9110, 91M0, 9210, 9260, 9340, 9420).",
      "sourceUrl": "https://bandi.mur.gov.it/incarichidiricerca.php/public/fellowship/id_fellow/322385",
      "verificationUrl": undefined
    },
    "fields": {
      "duration": "24 mesi",
      "department": "Dipartimento Territorio e Sistemi Agro-Forestali (TESAF)",
      "summary": "Rilievi negli ecosistemi forestali per valutare la struttura del popolamento e la composizione delle specie nell’ambito del progetto LIFE Next-GoProFor (WP2, Task 2.1). Attività presso TESAF e/o da remoto.",
      "verificationUrl": "https://testweb.tesaf.unipd.it/sites/tesaf.unipd.it/files/01_Bando_2026_IR_21%20TESAF_signed.pdf"
    },
    "deadlineTime": "13:00"
  },
  "mur-research-assignments-322383": {
    "expected": {
      "title": "Sviluppo e valutazione di percorsi formativi digitali per docenti e di Unità didattiche per promuovere l'inclusione e il senso di appartenenza degli studenti ospedalizzati o in istruzione domiciliare",
      "institution": "Università degli Studi di Firenze - dipartimento FORLILPSI",
      "department": "Da bando ufficiale",
      "positionType": "Incarico di ricerca",
      "location": "FIRENZE",
      "region": "Emilia-Romagna",
      "discipline": "Psicologia",
      "ssd": "PSIC-02/A - Psicologia dello sviluppo e dell'educazione",
      "gsd": "11/PSIC-02 - PSICOLOGIA DELLO SVILUPPO E DELL'EDUCAZIONE",
      "publishedAt": "2026-12-21",
      "deadline": "2027-01-15",
      "salaryOrAmount": "23.265",
      "duration": "Da bando ufficiale",
      "summary": "Il programma è collegato al progetto HIBISCUS, che intende sviluppare un modello di spazio di apprendimento inclusivo e ibrido per la scuola in ospedale e l'istruzione domiciliare, per aumentare la partecipazione dei bambini con malattia alla vita delle loro scuole di appartenenza. Intende incrementare l'uso delle tecnologie digitali e la conoscenza di unità didattiche esemplari degli insegnanti.",
      "sourceUrl": "https://bandi.mur.gov.it/incarichidiricerca.php/public/fellowship/id_fellow/322383",
      "verificationUrl": undefined
    },
    "fields": {
      "institution": "Università degli Studi di Firenze",
      "department": "Dipartimento di Formazione, Lingue, Intercultura, Letterature e Psicologia (FORLILPSI)",
      "location": "Firenze",
      "region": "Toscana",
      "duration": "12 mesi",
      "requirements": [
        "Laurea magistrale LM-51 o titolo equivalente conseguito da non più di sei anni",
        "Iscrizione alla Sezione A dell’Albo degli Psicologi",
        "Formazione documentata sui temi del bando e curriculum idoneo"
      ],
      "verificationUrl": "https://www.forlilpsi.unifi.it/upload/sub/Dipartimento_div/Bandi%20e%20Avvisi/incarichi%2022%20ter/ciucci-hibiscus/mod_03_a_bando_selezione_incarico_ricerca%20CIUCCI-HIBISCUS_signed-prot.pdf"
    },
    "deadlineTime": "24:00"
  },
  "mur-doctorates-321281": {
    "expected": {
      "title": "BANDO DI CONCORSO PER L’AMMISSIONE AL CORSO DI DOTTORATO IN “LA COMPOSIZIONE MUSICALE COME ECOSISTEMA SONORO: PROCESSI CREATIVI TRA SCRITTURA STRUMENTALE, TECNOLOGIE DIGITALI E INTELLIGENZA ARTIFICIALE” (DOT2684YBC)",
      "institution": "MUR e Conservatorio di Musica di Cagliari",
      "department": "Da bando ufficiale",
      "positionType": "PhD",
      "location": "Cagliari",
      "region": "Sicilia",
      "discipline": "Filosofia, storia, lingue e pedagogia",
      "ssd": "- Composizione",
      "gsd": "",
      "publishedAt": "2026-12-31",
      "deadline": "2026-12-31",
      "salaryOrAmount": "Da bando ufficiale",
      "duration": "Da bando ufficiale",
      "summary": "È indetta la procedura selettiva per l’ammissione al corso di dottorato di ricerca AFAM in “La composizione musicale come ecosistema sonoro: processi creativi tra scrittura strumentale, tecnologie digitali e intelligenza artificiale” (DOT2684YBC), XLII Ciclo (2026/2027 – 2028/2029), con sede amministrativa presso il Conservatorio di Musica “Giovanni Pierluigi da Palestrina” di Cagliari. Il corso di dottorato è istit...",
      "sourceUrl": "https://bandi.mur.gov.it/doctorate.php/public/fellowship/id_fellow/321281",
      "verificationUrl": undefined
    },
    "fields": {
      "region": "Sardegna",
      "publishedAt": "2026-12-01",
      "duration": "3 anni (XLII ciclo)",
      "requirements": [
        "Requisiti di ammissione e allegati nel bando ufficiale"
      ],
      "verificationUrl": "https://www.conservatoriocagliari.it/download/p1k8ol8gd8188j14puomi1p9mlan3.pdf"
    },
    "deadlineTime": "17:00"
  },
  "mur-doctorates-321300": {
    "expected": {
      "title": "Bando Dottorato di ricerca",
      "institution": "MUR e Conservatorio di Musica di Cagliari",
      "department": "Da bando ufficiale",
      "positionType": "PhD",
      "location": "Cagliari",
      "region": "Sardegna",
      "discipline": "Filosofia, storia, lingue e pedagogia",
      "ssd": "- Canto jazz",
      "gsd": "",
      "publishedAt": "2026-12-01",
      "deadline": "2026-12-31",
      "salaryOrAmount": "32.486",
      "duration": "Da bando ufficiale",
      "summary": "Il corso di dottorato di ricerca AFAM in “Intersezioni tra vocalità di tradizione orale, linguaggi improvvisativi jazz e modelli didattici contemporanei: analisi e metodologie di trasmissione” (DOT26SHLAN), è un percorso di alta formazione e ricerca artistica avanzata che esplora le intersezioni formali, estetiche e performative tra le tecniche fonatorie del canto di tradizione orale in Sardegna e i linguaggi improv...",
      "sourceUrl": "https://bandi.mur.gov.it/doctorate.php/public/fellowship/id_fellow/321300",
      verificationUrl: undefined
    },
    "fields": {
      "duration": "3 anni (XLII ciclo)",
      "requirements": [
        "Domanda via PEC entro il 31 dicembre 2026 alle 17:00 (ora italiana), con ricevuta del contributo di 50 €.",
        "La rettifica del 13 dicembre 2026 proroga il pagamento del contributo al 31 dicembre; consulta bando e rettifica per requisiti e allegati."
      ],
      "verificationUrl": "https://www.conservatoriocagliari.it/ricerca/dottorati.html"
    },
    "deadlineTime": "17:00"
  },
  "mur-fixed-term-researchers-154904": {
    "expected": {
      "title": "2 Ricercatori a tempo determinato in Tenure Track (RTT)",
      "institution": "Sapienza Università di Roma",
      "department": "Da bando ufficiale",
      "positionType": "RTT",
      "location": "Roma",
      "region": "Lazio",
      "discipline": "Altro / interdisciplinare",
      "ssd": "ANGL-01/C - Lingua, traduzione e linguistica inglese\nPSIC-03/A - Psicologia sociale",
      "gsd": "10/ANGL-01 - ANGLISTICA E ANGLOAMERICANISTICA\n11/PSIC-03 - PSICOLOGIA SOCIALE, DEL LAVORO E DELLE ORGANIZZAZIONI",
      "publishedAt": "2026-12-24",
      "deadline": "2026-12-31",
      "salaryOrAmount": "Da bando ufficiale",
      "duration": "Da bando ufficiale",
      "summary": "Procedura selettiva di chiamata per n. 2 posti di Ricercatore a tempo determinato in Tenure Track (RTT) indetta ai sensi dell’art. 24, c. 3, della L. 30 dicembre 2010, n. 240 - cod. concorso 2026RTTA012",
      "sourceUrl": "https://bandi.mur.gov.it/jobs.php/public/job/id_job/154904",
      "verificationUrl": undefined
    },
    "fields": {
      "publishedAt": "2026-12-01",
      "department": "Dipartimento di Comunicazione e Ricerca Sociale",
      "duration": "6 anni",
      "verificationUrl": "https://web.uniroma1.it/trasparenza/dettaglio_bando_albo/248227"
    }
  },
  "mur-research-assignments-322237": {
    "expected": {
      "title": "BANDO IR N. 3 ISOF BO_Sintesi e caratterizzazione di materiali a base di ciclodestrine e loro complessi supramolecolari",
      "institution": "Istituto per la Sintesi Organica e la Fotoreattività CNR ISOF- Consiglio Nazionale delle Ricerche",
      "department": "Da bando ufficiale",
      "positionType": "Incarico di ricerca",
      "location": "Bologna",
      "region": "Emilia-Romagna",
      "discipline": "Altro / interdisciplinare",
      "ssd": "CHEM-04/A - Chimica industriale\nCHEM-05/A - Chimica organica\nCHEM-06/A - Fondamenti chimici delle tecnologie",
      "gsd": "03/CHEM-04 - CHIMICA INDUSTRIALE\n03/CHEM-05 - CHIMICA ORGANICA\n03/CHEM-06 - FONDAMENTI CHIMICI DELLE TECNOLOGIE",
      "publishedAt": "2026-12-21",
      "deadline": "2027-01-05",
      "salaryOrAmount": "28.000 Euro",
      "duration": "durata 12 mesi",
      "summary": "L’attività di ricerca riguarderà la progettazione, la sintesi e la caratterizzazione di monomeri e polimeri a base di ciclodestrine. In particolare si prevede l’ottimizzazione di procedure di funzionalizzazione termiche e fotochimiche, la caratterizzazione spettroscopica (NMR) dei prodotti e la valutazione delle performance di inclusione supramolecolare con agenti terapeutici.",
      "sourceUrl": "https://bandi.mur.gov.it/incarichidiricerca.php/public/fellowship/id_fellow/322237",
      "verificationUrl": undefined
    },
    "fields": {
      "discipline": "Matematica, fisica e chimica",
      "duration": "12 mesi"
    }
  },
  "mur-research-contracts-320648": {
    "expected": {
      "title": "“Implementazione della qualità nutrizionale di prodotti carnei ad alto contenuto di servizio grazie all'introduzione di processi innovativi di trasformazione, conservazione e controllo” (ReadySafeMeat)",
      "institution": "Consiglio Nazionale delle Ricerche - Istituto di Scienze delle Produzioni Alimentari",
      "department": "Da bando ufficiale",
      "positionType": "Contratto di ricerca",
      "location": "Bari",
      "region": "Puglia",
      "discipline": "Altro / interdisciplinare",
      "ssd": "AGRI-08/A - Microbiologia agraria, alimentare e ambientale\nAGRI-05/A - Entomologia generale e applicata\nAGRI-05/B - Patologia vegetale",
      "gsd": "07/AGRI-08 - MICROBIOLOGIA AGRARIA, ALIMENTARE E AMBIENTALE\n07/AGRI-05 - PATOLOGIA VEGETALE ED ENTOMOLOGIA",
      "publishedAt": "2026-12-18",
      "deadline": "2026-12-31",
      "salaryOrAmount": "48.000 Euro",
      "duration": "24 mesi",
      "summary": "L'attività di ricerca del/della candidato/a sarà finalizzata ad ottimizzare protocolli e flussi operativi per ridurre criticità di real matrix (es. background alto/segnali aspecifici; soglie/tempi non compatibili con metodica rapida), applicare i sistemi biosensoristici sviluppati agli scenari aziendali (ingredienti crudi, lavorati e trattati termicamente, alimenti conservati in differenti condizioni, superfici di l...",
      "sourceUrl": "https://bandi.mur.gov.it/contrattidiricerca.php/public/fellowship/id_fellow/320648",
      "verificationUrl": undefined
    },
    "fields": {
      "discipline": "Ambiente, agraria e veterinaria"
    }
  },
  "mur-research-assignments-322388": {
    "expected": {
      "title": "Realizzazione di un magnetometro compatto con atomi ultra-freddi di potassio",
      "institution": "Università degli studi di Firenze",
      "department": "Da bando ufficiale",
      "positionType": "Incarico di ricerca",
      "location": "Sesto Fioentino",
      "region": "Toscana",
      "discipline": "Matematica, fisica e chimica",
      "ssd": "PHYS-03/A - Fisica sperimentale della materia e applicazioni",
      "gsd": "02/PHYS-03 - FISICA SPERIMENTALE DELLA MATERIA E APPLICAZIONI",
      "publishedAt": "2026-12-21",
      "deadline": "2027-01-11",
      "salaryOrAmount": "23.265 Euro",
      "duration": "12 mesi",
      "summary": "Il progetto ha come obiettivo la progettazione di un apparato compatto, adatto ad applicazioni spaziali, basato su atomi ultrafreddi di potassio-39 per la misura di campi magnetici. L’attività comprenderà la progettazione di un atom chip per la produzione e il controllo di nuvole atomiche ultrafredde. Nello sviluppo del chip sarà studiata una configurazione di fili capace di generare i campi magnetici necessari anch...",
      "sourceUrl": "https://bandi.mur.gov.it/incarichidiricerca.php/public/fellowship/id_fellow/322388",
      "verificationUrl": undefined
    },
    "fields": {
      "location": "Sesto Fiorentino",
      "department": "Dipartimento di Fisica e Astronomia"
    }
  },
  "mur-professor-calls-155643": {
    "expected": {
      "title": "Professore di II fascia - GSD 05/BIOS-12, SSD BIOS-12/A Anatomia umana (D.R. n. 156/2026)",
      "institution": "UNINEUROMED - Neuromed Mediterranean University of Sciences and Technologies",
      "department": "Da bando ufficiale",
      "positionType": "Professore II fascia",
      "location": "Pozzilli",
      "region": "Lazio",
      "discipline": "Biologia, biotech e farmacia",
      "ssd": "BIOS-12/A - Anatomia umana",
      "gsd": "05/BIOS-12 - ANATOMIA UMANA",
      "publishedAt": "2026-12-18",
      "deadline": "2027-01-02",
      "salaryOrAmount": "Da bando ufficiale",
      "duration": "Da bando ufficiale",
      "summary": "Procedura di selezione per n. 1 posto di Professore di II fascia (art. 18, comma 1, Legge n. 240/2010), GSD 05/BIOS-12, SSD BIOS-12/A Anatomia umana, indetta con D.R. n. 156/2026. Sede: Pozzilli (IS). Avviso in Gazzetta Ufficiale - IV Serie Speciale n. 97 del 18/12/2026. Domanda tramite PEC a unineuromed@legalmail.it entro il 02/01/2027.",
      "sourceUrl": "https://bandi.mur.gov.it/profcalls.php/public/job/id_job/155643",
      "verificationUrl": undefined
    },
    "fields": {
      "region": "Molise",
      "verificationUrl": "https://www.unineuromed.it/ateneo/bandi-di-concorso/decreto-n-1562026-selezione-per-professore-di-ii-fascia-gsd-05bios-12-ssd-bios-12a-anatomia-umana/"
    }
  },
  "mur-research-assignments-322406": {
    "expected": {
      "title": "Bando di selezione per titoli e colloquio per il conferimento di n 1 “Incarico di Ricerca”, ai sensi dell'art. 22-ter della Legge 30/12/2010 n. 240, durata di 18 mesi Istituto per la Scienza e la Tecnologia dei Plasmi, sede di lavoro di Rende (CS)",
      "institution": "ASI",
      "department": "Da bando ufficiale",
      "positionType": "Incarico di ricerca",
      "location": "Rende (CS)",
      "region": "Italia",
      "discipline": "Matematica, fisica e chimica",
      "ssd": "-",
      "gsd": "02/PHYS-05 - ASTROFISICA E COSMOLOGIA, FISICA DELLO SPAZIO, DELLA TERRA E DEL CLIMA",
      "publishedAt": "2026-12-18",
      "deadline": "2027-01-21",
      "salaryOrAmount": "Da bando ufficiale",
      "duration": "Da bando ufficiale",
      "summary": "È indetta una selezione pubb per titoli e colloquio, di n. 1 Incarico di ricerca ai sensi dell’articolo 22-ter della legge 30 dicembre 2010, n. 240. - CUP: C83C25000900005 - Programma di ricerca: “Radial Evolution of large and KInetic-scale Processes in the Expanding Solar wind (REKIPES)”, avente ad oggetto “Studio della turbolenza e il riscaldamento del plasma durante l’espansione radiale del vento solare” - Area/e...",
      "sourceUrl": "https://bandi.mur.gov.it/incarichidiricerca.php/public/fellowship/id_fellow/322406",
      "verificationUrl": undefined
    },
    "fields": {
      "institution": "CNR – Istituto per la Scienza e la Tecnologia dei Plasmi (ISTP)",
      "region": "Calabria",
      "duration": "18 mesi",
      "summary": "Incarico nel progetto REKIPES sullo studio della turbolenza e del riscaldamento del plasma durante l’espansione radiale del vento solare, presso la sede di lavoro di Rende indicata nel titolo del bando."
    }
  },
  "mur-research-assignments-322424": {
    "expected": {
      "title": "La traduzione della narrativa contemporanea ispanica in Italia (2000 2026) e il suo impatto sociale",
      "institution": "ALMA MATER STUDIORUM - UNIVERSITA' DI BOLOGNA - - DIPARTIMENTO DI INTERPRETAZIONE E TRADUZIONE DIT",
      "department": "Da bando ufficiale",
      "positionType": "Incarico di ricerca",
      "location": "Bologna",
      "region": "Emilia-Romagna",
      "discipline": "Altro / interdisciplinare",
      "ssd": "-",
      "gsd": "",
      "publishedAt": "2026-12-22",
      "deadline": "2027-01-11",
      "salaryOrAmount": "Da bando ufficiale",
      "duration": "Da bando ufficiale",
      "summary": "L'incarico di ricerca si inserisce all'interno del Progetto Hisoleta (Historia social de la Lengua Española en Italia) e indaga la selezione, l’acquisizione, la diffusione e la ricezione della narrativa ispanica contemporanea in Italia, con particolare attenzione all’impatto sociale e culturale della traduzione. Una prima fase, perlopiù quantitativa, analizza la produzione di un campione rappresentativo di case edit...",
      "sourceUrl": "https://bandi.mur.gov.it/incarichidiricerca.php/public/fellowship/id_fellow/322424",
      "verificationUrl": undefined
    },
    "fields": {
      "discipline": "Filosofia, storia, lingue e pedagogia",
      "department": "Dipartimento di Interpretazione e Traduzione (DIT)",
      "location": "Sede da verificare",
      "summary": "Ricerca sulla traduzione della narrativa ispanica contemporanea in Italia e sulla sua diffusione e ricezione sociale e culturale, nell’ambito del progetto Hisoleta. Il DIT ha sede a Forlì: consultare il bando per confermare la sede di lavoro."
    }
  },
  "mur-postdoc-assignments-322075": {
    "expected": {
      "title": "n. 20 incarichi post-doc art. 22bis L. 240/2010 - 2026IPD19",
      "institution": "Università degli Studi di Padova",
      "department": "Da bando ufficiale",
      "positionType": "Postdoc",
      "location": "Padova",
      "region": "Veneto",
      "discipline": "Altro / interdisciplinare",
      "ssd": "PHYS-05/A - Astrofisica, cosmologia e scienza dello spazio\nIBIO-01/A - Bioingegneria\nBIOS-08/A - Biologia molecolare\nCHEM-03/A - Chimica generale e inorganica\nAGRI-01/A - Economia agraria, alimentare ed estimo rurale\nPHYS-04/A - Fisica teorica della materia, modelli, metodi matematici e applicazioni\nBIOS-06/A - Fisiologia\nICHI-02/A - Impianti chimici\nICHI-02/B - Chimica industriale tecnologica\nAGRI-04/A - Idraulica agraria e sistemazioni idraulico-forestali\nAGRI-04/B - Meccanica agraria\nGEOS-02/C - Geologia strutturale e tettonica\nPAED-01/A - Pedagogia generale e sociale\nAGRI-09/C - Zootecnia speciale\nAGRI-03/A - Arboricoltura generale e coltivazioni arboree\nMEDS-26/A - Scienze tecniche di medicina di laboratorio\nBIOS-03/B - Antropologia",
      "gsd": "02/PHYS-05 - ASTROFISICA E COSMOLOGIA, FISICA DELLO SPAZIO, DELLA TERRA E DEL CLIMA\n09/IBIO-01 - BIOINGEGNERIA\n05/BIOS-08 - BIOLOGIA MOLECOLARE\n03/CHEM-03 - CHIMICA GENERALE E INORGANICA\n07/AGRI-01 - ECONOMIA AGRARIA, ALIMENTARE ED ESTIMO RURALE\n02/PHYS-04 - FISICA TEORICA DELLA MATERIA, MODELLI, METODI MATEMATICI E APPLICAZIONI\n05/BIOS-06 - FISIOLOGIA\n09/ICHI-02 - IMPIANTI E PROCESSI INDUSTRIALI CHIMICI\n07/AGRI-04 - INGEGNERIA AGRARIA, FORESTALE E DEI BIOSISTEMI\n04/GEOS-02 - PALEONTOLOGIA, GEOLOGIA STRATIGRAFICA E SEDIMENTOLOGIA, GEOLOGIA STRUTTURALE E TETTONICA\n11/PAED-01 - PEDAGOGIA E STORIA DELLA PEDAGOGIA E DELL'EDUCAZIONE\n07/AGRI-09 - SCIENZE E TECNOLOGIE ANIMALI\n07/AGRI-03 - SCIENZE E TECNOLOGIE DEI SISTEMI ARBOREI E FORESTALI\n06/MEDS-26 - SCIENZE TECN. DI MEDICINA DI LABOR., SC. DELLE PROF. SANIT. TECN. DIAGNOSTICHE, ASSIST. E DELLA PREVENZIONE, SC. DELLE PROF. SANIT. DELLA RIABILITAZIONE, SC. TECN. MED. E CHIRURG. AVANZATE\n05/BIOS-03 - ZOOLOGIA E ANTROPOLOGIA",
      "publishedAt": "2026-12-21",
      "deadline": "2027-01-15",
      "salaryOrAmount": "Da bando ufficiale",
      "duration": "Da bando ufficiale",
      "summary": "Bando di selezione per il conferimento di n. 20 incarichi post, ai sensi dell’art. 22bis della Legge 30 dicembre 2010, – 2026IPD19",
      "sourceUrl": "https://bandi.mur.gov.it/incarichipostdoc.php/public/fellowship/id_fellow/322075",
      "verificationUrl": undefined
    },
    "fields": {
      "summary": "Il bando 2026IPD19 prevedeva 20 incarichi; il decreto 5521 del 21 dicembre ha revocato il solo Allegato 9 (BIOS-06/A, II bando, Fisiologia). Restano 19 incarichi, salvo ulteriori aggiornamenti. Temi, sedi, durate e importi sono distinti nei singoli allegati. Domande entro le ore 13 del 15 gennaio 2027.",
      "verificationUrl": "https://www.unipd.it/procedura-2026IPD19"
    },
    "deadlineTime": "13:00"
  },
  "mur-research-contracts-322397": {
    "expected": {
      "title": "Procedura pubblica di selezione per 1 contratto di ricerca",
      "institution": "Università degli studi di Bergamo - DIPSA",
      "department": "Da bando ufficiale",
      "positionType": "Contratto di ricerca",
      "location": "Bergamo",
      "region": "Lombardia",
      "discipline": "Economia, diritto e politica",
      "ssd": "ECON-06/A - Economia aziendale",
      "gsd": "13/ECON-06 - ECONOMIA AZIENDALE",
      "publishedAt": "2026-12-21",
      "deadline": "2027-01-20",
      "salaryOrAmount": "Da bando ufficiale",
      "duration": "Da bando ufficiale",
      "summary": "Procedura pubblica di selezione ai sensi dell’articolo 22 della legge 240 del 30.12.2010 per il conferimento di n. 1 contratto di ricerca presso il Dipartimento di Scienze Aziendali dell’Università degli studi di Bergamo – Codice PICA: 26CR009",
      "sourceUrl": "https://bandi.mur.gov.it/contrattidiricerca.php/public/fellowship/id_fellow/322397",
      "verificationUrl": undefined
    },
    "fields": {
      "department": "Dipartimento di Scienze Aziendali",
      "verificationUrl": "https://www.unibg.it/bandi/codice-pica-26cr009-procedura-pubblica-selezione-conferimento-n-1-contratto-ricerca-presso"
    },
    "deadlineTime": "12:00"
  },
  // MUR lists the project and Rome under "Finanziatore", not as the work site.
  "mur-research-contracts-322305": {
    expected: {
      title: "Sviluppo e validazione di metodologie per la caratterizzazione comportamentale e la valutazione del benessere animale nell'ambito delle infrastrutture di ricerca biomedica",
      institution: "Mouse Clinic Monterotondo FOE 2025",
      department: "Da bando ufficiale",
      positionType: "Contratto di ricerca",
      location: "Roma",
      region: "Lazio",
      ssd: "BIOS-10/A - Biologia cellulare e applicata",
      publishedAt: "2026-12-18",
      deadline: "2027-01-04",
      salaryOrAmount: "48.000 Euro",
      duration: "Da bando ufficiale",
      sourceUrl: "https://bandi.mur.gov.it/contrattidiricerca.php/public/fellowship/id_fellow/322305",
      verificationUrl: undefined
    },
    fields: {
      institution: "CNR – Istituto di Biochimica e Biologia Cellulare",
      location: "Sede da verificare",
      region: "Italia"
    }
  },
  // Sapienza 2026CDR5, arts. 1 and 13.
  "mur-research-contracts-322324": {
    expected: {
      title: "Probabilità e sue applicazioni alla fisica statistica",
      institution: "Dipartimento di Matematica Guido Castelnuovo - Sapienza Università di Roma",
      department: "Da bando ufficiale",
      positionType: "Contratto di ricerca",
      location: "Roma",
      region: "Lazio",
      ssd: "MATH-03/B - Probabilità e statistica matematica",
      publishedAt: "2026-12-18",
      deadline: "2027-01-17",
      salaryOrAmount: "28.456 Euro",
      duration: "Da bando ufficiale",
      sourceUrl: "https://bandi.mur.gov.it/contrattidiricerca.php/public/fellowship/id_fellow/322324",
      verificationUrl: undefined
    },
    fields: {
      duration: "24 mesi",
      verificationUrl: "https://web.uniroma1.it/trasparenza/dettaglio_bando_albo/248575"
    }
  },
  // UniCam D.R. 101376, art. 1. The university is not the work site.
  "mur-research-contracts-322323": {
    expected: {
      title: "Regolazione del miRNoma e dei meccanismi endocrino-metabolici in modelli sperimentali di alterazione del comportamento alimentare e dell'omeostasi energetica",
      institution: "Università di Camerino",
      department: "Da bando ufficiale",
      positionType: "Contratto di ricerca",
      location: "Camerino",
      region: "Marche",
      ssd: "BIOS-04/A - Anatomia, biologia cellulare e biologia dello sviluppo comparate",
      publishedAt: "2026-12-18",
      deadline: "2027-01-18",
      salaryOrAmount: "Da bando ufficiale",
      duration: "Da bando ufficiale",
      sourceUrl: "https://bandi.mur.gov.it/contrattidiricerca.php/public/fellowship/id_fellow/322323",
      verificationUrl: undefined
    },
    fields: {
      location: "San Benedetto del Tronto (AP)",
      department: "Scuola di Bioscienze e Medicina Veterinaria",
      duration: "24 mesi",
      verificationUrl: "https://www.unicam.it/bandi/2026/bando-dr-protn-101376-del-18122026"
    }
  },
  // UniCal, D.D. 340, art. 1. The amount is an employer budget, not annual pay.
  "mur-research-assignments-322306": {
    expected: {
      sourceUrl: "https://bandi.mur.gov.it/incarichidiricerca.php/public/fellowship/id_fellow/322306",
      title: "Studio della termalizzazione di gas di fotoni in fibra ottica",
      institution: "MUR - Università della Calabria",
      department: "Da bando ufficiale",
      location: "Rende",
      region: "Italia",
      deadline: "2027-01-08",
      duration: "mensile"
    },
    fields: {
      institution: "Università della Calabria",
      department: "Dipartimento di Fisica",
      region: "Calabria",
      duration: "12 mesi",
      verificationUrl: "https://unical.portaleamministrazionetrasparente.it/archivio22_bandi-di-concorso_0_36995_874_1.html"
    }
  },
  // 18 December. For IRBIM the only city listed by MUR belongs to the funder.
  "mur-postdoc-assignments-322226": {
    expected: {
      sourceUrl: "https://bandi.mur.gov.it/incarichipostdoc.php/public/fellowship/id_fellow/322226",
      location: "Napoli",
      region: "Campania",
      institution: "Universita DEGLI STUDI DI NAPOLI FEDERICO II",
      department: "Da bando ufficiale",
      deadline: "2027-01-18",
      title: "HFSP",
      duration: "Da bando ufficiale"
    },
    fields: {
      duration: "18 mesi"
    }
  },
  "mur-research-contracts-322183": {
    expected: {
      sourceUrl: "https://bandi.mur.gov.it/contrattidiricerca.php/public/fellowship/id_fellow/322183",
      location: "Mazara del Vallo",
      region: "Lazio",
      institution: "CNR IRBIM",
      department: "Da bando ufficiale",
      deadline: "2026-12-27",
      title: "Innovazione tecnologica e Ricerca su Biologia marina, biodiversità, pesca e acquacoltura, oceanografia, ed Impatti antropici sul biota Marino",
      duration: "Da bando ufficiale"
    },
    fields: {
      location: "Sede da verificare",
      region: "Italia"
    }
  },
  "mur-research-contracts-322227": {
    expected: {
      sourceUrl: "https://bandi.mur.gov.it/contrattidiricerca.php/public/fellowship/id_fellow/322227",
      location: "ROMA",
      region: "Lazio",
      institution: "Ministero dell'Università e della Ricerca (MUR)",
      department: "Da bando ufficiale",
      deadline: "2027-01-07",
      title: "Comunicazione scientifica digitale, public engagement e storytelling immersivo per l'Infrastruttura di Ricerca STAR",
      duration: "mensile"
    },
    fields: {
      institution: "Università della Calabria",
      department: "Dipartimento di Fisica – Infrastruttura di Ricerca STAR",
      location: "Arcavacata di Rende (CS)",
      region: "Calabria",
      duration: "24 mesi",
      verificationUrl: "https://unical.portaleamministrazionetrasparente.it/archivio22_bandi-di-concorso_0_36969_874_1.html"
    }
  },
  "mur-postdoc-assignments-322229": {
    expected: {
      sourceUrl: "https://bandi.mur.gov.it/incarichipostdoc.php/public/fellowship/id_fellow/322229",
      location: "Roma",
      region: "Lazio",
      institution: "Università Sapienza Dipartimento di Medicina sperimentale",
      department: "Da bando ufficiale",
      deadline: "2027-01-16",
      title: "Targeting ENdocrine-vascular FLOWs to Reset metabolism",
      duration: "mensile"
    },
    fields: {
      institution: "Sapienza Università di Roma",
      department: "Dipartimento di Medicina Sperimentale",
      duration: "12 mesi",
      verificationUrl: "https://trasparenza.uniroma1.it/download/2884538.html"
    }
  },
  "mur-research-contracts-322225": {
    expected: {
      sourceUrl: "https://bandi.mur.gov.it/contrattidiricerca.php/public/fellowship/id_fellow/322225",
      location: "Agrate Brianza (MB)",
      region: "Italia",
      institution: "CNR IMM",
      department: "Da bando ufficiale",
      deadline: "2027-01-01",
      title: "Progetto DFM.AD003.739 Two-Dimensional Materials Enabling Augmented Performance Technologies “2DMFactory”",
      duration: "Da bando ufficiale"
    },
    fields: {
      region: "Lombardia"
    }
  },
  "mur-research-assignments-322152": {
    expected: {
      sourceUrl: "https://bandi.mur.gov.it/incarichidiricerca.php/public/fellowship/id_fellow/322152",
      location: "Roma",
      region: "Piemonte",
      institution: "Dip. Ingegneria meccanica e aerospaziale-Sapienza Università di Roma",
      deadline: "2027-01-15",
      title: "Studio e Ottimizzazione della integrazione di fonti energetiche rinnovabili all’interno di unità navali",
      duration: "mensile"
    },
    fields: {
      institution: "Sapienza Università di Roma",
      department: "Dipartimento di Ingegneria Meccanica e Aerospaziale",
      region: "Lazio",
      duration: "12 mesi",
      verificationUrl: "https://trasparenza.uniroma1.it/download/2880898.html"
    }
  },
  "mur-postdoc-assignments-322158": {
    expected: {
      sourceUrl: "https://bandi.mur.gov.it/incarichipostdoc.php/public/fellowship/id_fellow/322158",
      location: "Roma",
      region: "Piemonte",
      institution: "Dip. Ingegneria meccanica e aerospaziale-Sapienza Università di Roma",
      deadline: "2027-01-15",
      title: "Fluidodinamica dei flussi viscoelastici polimerici",
      duration: "mensile"
    },
    fields: {
      institution: "Sapienza Università di Roma",
      department: "Dipartimento di Ingegneria Meccanica e Aerospaziale",
      region: "Lazio",
      duration: "24 mesi",
      verificationUrl: "https://trasparenza.uniroma1.it/download/2880925.html"
    }
  },
  "mur-research-assignments-322172": {
    expected: {
      sourceUrl: "https://bandi.mur.gov.it/incarichidiricerca.php/public/fellowship/id_fellow/322172",
      location: "Roma",
      region: "Lazio",
      institution: "Dip. Ingegneria meccanica e aerospaziale-Sapienza Università di Roma",
      deadline: "2027-01-16",
      title: "Sviluppo di modelli avanzati e di casi benchmark DNS/LES per flussi reattivi e multifase ad alta velocità su architetture exascale",
      duration: "mensile"
    },
    fields: {
      institution: "Sapienza Università di Roma",
      department: "Dipartimento di Ingegneria Meccanica e Aerospaziale",
      region: "Lazio",
      duration: "12 mesi",
      verificationUrl: "https://trasparenza.uniroma1.it/download/2881490.html"
    }
  },
  "mur-postdoc-assignments-322148": {
    expected: {
      sourceUrl: "https://bandi.mur.gov.it/incarichipostdoc.php/public/fellowship/id_fellow/322148",
      location: "CATANZARO",
      region: "Lazio",
      institution: "PRCALABRIAFESRFSE2021–2027PRIORITA’1 Una Calabria più competitiva e intelligente AZIONE1.1.1",
      deadline: "2027-01-07",
      title: "Sintesi e caratterizzazione di film elettrocromici ed elettrofluorocromici per lo sviluppo di dispositivi innovativi contenenti sistemi plasmonici e per lo scale-up dei dimostratori.",
      duration: "mensile"
    },
    fields: {
      institution: "Università della Calabria",
      department: "Dipartimento di Fisica",
      location: "Rende",
      region: "Calabria",
      duration: "12 mesi",
      verificationUrl: "https://unical.portaleamministrazionetrasparente.it/archivio22_bandi-di-concorso_0_36952_874_1.html"
    }
  },
  "mur-postdoc-assignments-322150": {
    expected: {
      sourceUrl: "https://bandi.mur.gov.it/incarichipostdoc.php/public/fellowship/id_fellow/322150",
      location: "Rende",
      region: "Italia",
      institution: "Università della Calabria",
      deadline: "2027-01-08",
      title: "Master di II livello in “Innovazione Tecnologica, progettazione e gestione sostenibile degli impianti di acquacoltura”, - Patti Territoriali per l’alta formazione delle imprese (art. 14 bis, comma 2, del D.L. 152/2021) – CUP H22C24000120001",
      duration: "Mensile"
    },
    fields: {
      department: "Dipartimento di Biologia, Ecologia e Scienze della Terra",
      region: "Calabria",
      duration: "12 mesi",
      verificationUrl: "https://unical.portaleamministrazionetrasparente.it/archivio22_bandi-di-concorso_0_36955_874_1.html"
    }
  },
  "mur-research-assignments-322151": {
    expected: {
      sourceUrl: "https://bandi.mur.gov.it/incarichidiricerca.php/public/fellowship/id_fellow/322151",
      location: "PISA",
      region: "Toscana",
      institution: "ISTITUTO DI FISIOLOGIA CLINICA",
      deadline: "2026-12-31",
      title: "(EDTGS) – caratterizzazione delle alterazioni delle modifiche post-trascrizionali nel cancro, sia a livello del singolo gene sia a livello dell’intero trascrittoma",
      summary: "l’incaricato/a si occuperà principalmente di analizzare i dati di sequenziamento direct RNA ottenuti mediante tecnologia Oxford Nanopore e, in questo contesto, svilupperà pipeline bioinformatiche per identificare modifiche dell’RNA come m6A e A-to-I. L’attività sarà svolta presso l’IFC-CNR – URT di Firenze"
    },
    fields: {
      location: "Firenze"
    }
  },
  "mur-postdoc-assignments-322153": {
    expected: {
      sourceUrl: "https://bandi.mur.gov.it/incarichipostdoc.php/public/fellowship/id_fellow/322153",
      location: "Frascati",
      region: "Lazio",
      institution: "INFN - Istituto Nazionale di Fisica Nucleare",
      deadline: "2026-12-26",
      title: "Test della natura dei buchi neri tramite le onde gravitazionali emesse da oggetti compatti senza orizzonte.",
      summary: "Bando n. 29442/2026 per il conferimento di n. 1 incarico post-doc per ricerca scientifica, di Fascia 2 presso la Sezione di Roma."
    },
    fields: {
      location: "Roma",
      verificationUrl: "https://jobs.dsi.infn.it/borseassegni/pdf/getfile.php?filename=29442.pdf"
    }
  }
};

// The cache can already contain the enriched fields after a sync. A retained
// verification URL alone is not proof that this is still the reviewed call.
export function matchesVerifiedCall(position) {
  const call = verifiedCalls[position.id];
  if (!call || position.archivedAt) return false;
  return Object.entries({ ...call.expected, ...call.fields })
    .every(([key, value]) => Array.isArray(value)
      ? JSON.stringify(position[key]) === JSON.stringify(value)
      : position[key] === value);
}

export function verifiedDeadlineTime(position) {
  const call = verifiedCalls[position.id];
  return call?.deadlineTime && matchesVerifiedCall(position) ? call.deadlineTime : null;
}

export function applyVerifiedPositionEnrichment(position) {
  const call = verifiedCalls[position.id];
  if (call && !position.archivedAt &&
      Object.entries(call.expected).every(([key, value]) => position[key] === value)) {
    position = { ...position, ...call.fields };
  }
  const enrichment = verifiedPositionEnrichments[position.id];
  const workLocation = verifiedWorkLocations[position.id];
  const verifiedLocation =
    !position.archivedAt &&
    workLocation &&
    workLocation.sourceUrl === position.sourceUrl &&
    position.location === "Frascati" &&
    workLocation.region === position.region
      ? workLocation
      : null;
  const enriched = enrichment || verifiedLocation
    ? { ...position, ...enrichment, ...verifiedLocation }
    : position;

  if (!needsContextualSummary(enriched)) return enriched;

  return {
    ...enriched,
    summary: buildSourceFieldSummary(enriched, { includeDuration: isBicoccaPostdocBoilerplate(enriched) })
  };
}

function isUrlOnly(value) {
  return /^https?:\/\/\S+$/i.test(String(value ?? "").trim());
}

function needsContextualSummary(position) {
  const summary = cleanText(position.summary);
  const title = cleanTopicTitle(position.title);
  return isUrlOnly(summary) ||
    (summary && title && normalizeForComparison(summary) === normalizeForComparison(title)) ||
    isBarePostdocSummary(position) ||
    isBicoccaPostdocBoilerplate(position);
}

function isBarePostdocSummary(position) {
  const title = cleanTopicTitle(position.title);
  return position.positionType === "Postdoc" &&
    /^incarico post-doc$/i.test(cleanText(position.summary)) &&
    title && !isGenericAdministrativeTitle(title);
}

function normalizeForComparison(value) {
  return cleanText(value).toLocaleLowerCase("it").replace(/[^a-z0-9à-ÿ]+/gi, " ").trim();
}

function buildSourceFieldSummary(position, { includeDuration = false } = {}) {
  const type = cleanText(position.positionType) || "Opportunità di ricerca";
  const institution = cleanText(position.institution) || "l’ente indicato nel bando";
  const sector = cleanText(position.ssd);
  const title = cleanTopicTitle(position.title);
  const parts = [`${type} presso ${institution}`];

  if (sector && sector !== "-") parts.push(`nel settore ${sector}`);
  if (title && !isGenericAdministrativeTitle(title)) parts.push(`sul tema “${title}”`);

  const duration = includeDuration ? cleanText(position.duration) : "";
  const deadline = formatItalianDate(position.deadline);
  return `${parts.join(" ")}.${duration && duration !== "Da bando ufficiale" ? ` Durata: ${duration}.` : ""}${deadline ? ` Scadenza per le candidature: ${deadline}.` : ""}`;
}

function isBicoccaPostdocBoilerplate(position) {
  const title = cleanText(position.title);
  const summary = cleanText(position.summary);
  const sector = cleanText(position.ssd);
  return cleanText(position.institution) === "Università degli Studi di Milano - Bicocca" &&
    position.positionType === "Postdoc" &&
    /^procedura selettiva per il conferimento di n\. 1 incarico post-doc$/i.test(title) &&
    /^selezione pubblica per il conferimento di n\. 1 incarico post-doc\b/i.test(summary) &&
    sector && sector !== "-";
}

function isGenericAdministrativeTitle(value) {
  return /^(procedura selettiva|selezione pubblica|procedura di selezione|avviso pubblico)\b/i.test(value);
}

function cleanText(value) {
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "";
}

function cleanTopicTitle(value) {
  return cleanText(value).replace(/^[“”"']+|[“”"']+$/g, "").trim();
}

function formatItalianDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(cleanText(value));
  if (!match) return "";

  const months = [
    "gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno",
    "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"
  ];
  const month = months[Number(match[2]) - 1];
  return month ? `${Number(match[3])} ${month} ${match[1]}` : "";
}
