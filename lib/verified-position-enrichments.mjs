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
    .every(([key, value]) => position[key] === value);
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
