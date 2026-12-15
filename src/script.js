/* GC Portfolio per LiveCodes · adattato da main 921ca98. */
(() => {
  "use strict";

  const Marked = loadMarkdownParser();
  const get = (id) => document.getElementById(id);

  // Configurazione e curriculum della versione di riferimento
  const publicRoot = "https://portfolio.gcprof-academy.com/";
  const previewKey = "gc-portfolio-livecodes.921ca98.draft";

  const embeddedImages = loadEmbeddedImages();
  const publishedConfig = {
    "version": 2,
    "site": {
      "title": "Giuseppe Carnabuci",
      "description": "Il portfolio di Giuseppe Carnabuci, docente di informatica e ingegnere informatico. Didattica, software, elettronica e chitarra.",
      "brand": "GC Portfolio",
      "initials": "GC",
      "footer": "Giuseppe Carnabuci · Portfolio",
      "topLabel": "Torna all’inizio",
      "projectLabel": "Leggi il progetto",
      "detailLabel": "Cosa ho realizzato"
    },
    "hero": {
      "name": "Giuseppe\nCarnabuci",
      "role": "Docente di informatica · Ingegnere informatico",
      "body": "Insegno informatica e progetto software. Nei miei corsi e nei laboratori, il codice diventa qualcosa da provare, capire e costruire.",
      "pathLabel": "Scopri il mio percorso",
      "projectsLabel": "Esplora i progetti",
      "image": {
        "src": embeddedImages.portrait,
        "alt": "Giuseppe Carnabuci"
      }
    },
    "sectionOrder": [
      "path",
      "projects",
      "interests",
      "contact"
    ],
    "sections": {
      "path": {
        "enabled": true,
        "nav": "Percorso",
        "title": "Il mio percorso",
        "body": "Dall’ingegneria informatica all’insegnamento. Continuo a sviluppare software e a usarlo per costruire esperienze di apprendimento.",
        "entries": [
          {
            "label": "Formazione",
            "title": "Ingegneria informatica",
            "body": "Mi sono laureato in Ingegneria informatica alla Sapienza Università di Roma.",
            "links": []
          },
          {
            "label": "Sviluppo",
            "title": "Software e web",
            "body": "Il mio percorso professionale comprende lo sviluppo full stack e il software per la visione artificiale.",
            "links": []
          },
          {
            "label": "Insegnamento",
            "title": "Dalla teoria al laboratorio",
            "body": "Insegno informatica e curo GCProf Academy, dove raccolgo corsi, esercizi e laboratori guidati.",
            "links": [
              {
                "label": "Visita GCProf Academy",
                "url": "https://gcprof-academy.com/"
              }
            ]
          }
        ]
      },
      "projects": {
        "enabled": true,
        "nav": "Progetti",
        "title": "Progetti",
        "body": "Piattaforme, attività didattiche e prototipi realizzati con software ed elettronica."
      },
      "interests": {
        "enabled": true,
        "nav": "Hobbies",
        "title": "GC Hobbies",
        "body": "Suono la chitarra elettrica e mi piace capire come nasce un suono, dai pickup alle simulazioni di amplificatori e agli effetti digitali.",
        "image": {
          "src": "./assets/stratocaster.webp",
          "alt": "Fender Stratocaster con finitura sunburst"
        },
        "caption": "Fender Stratocaster 50th Anniversary",
        "links": [],
        "gallery": [
          {
            "title": "Fender Stratocaster",
            "caption": "Fender Stratocaster 50th Anniversary",
            "image": {
              "src": "./assets/stratocaster.webp",
              "alt": "Fender Stratocaster con finitura sunburst"
            }
          },
          {
            "title": "PRS",
            "caption": "PRS CE-SE",
            "image": {
              "src": embeddedImages.prs,
              "alt": ""
            }
          }
        ],
        "galleryTitle": "GC Gear"
      },
      "contact": {
        "enabled": true,
        "nav": "Contatti",
        "title": "Contatti",
        "body": "Scrivimi per collaborazioni, progetti software e iniziative didattiche."
      }
    },
    "cv": {
      "show": true,
      "enabled": true,
      "title": "Curriculum vitae",
      "intro": "Consulta il mio percorso professionale e formativo.",
      "unavailable": "Il CV sarà disponibile dopo la revisione.",
      "openLabel": "Apri il CV",
      "printLabel": "Esporta in PDF",
      "backLabel": "Torna al portfolio"
    },
    "contacts": [
      {
        "label": "LinkedIn",
        "url": "https://www.linkedin.com/in/giuseppecarnabuci/",
        "icon": "auto"
      },
      {
        "label": "GitHub",
        "url": "https://github.com/gcarnab",
        "icon": "auto"
      },
      {
        "label": "Youtube",
        "url": "https://www.youtube.com/@GiuseppeCarnabuci",
        "icon": "auto"
      }
    ],
    "categories": [
      {
        "id": "didattica",
        "label": "Didattica"
      },
      {
        "id": "software",
        "label": "Software"
      },
      {
        "id": "elettronica",
        "label": "Elettronica"
      }
    ],
    "projects": [
      {
        "title": "GCProf Academy",
        "categories": [
          "didattica",
          "software"
        ],
        "cover": "academy",
        "summary": "Una piattaforma didattica per esplorare corsi, quiz e laboratori di informatica.",
        "detail": "Sviluppo e amministro una piattaforma che organizza i corsi in moduli e affianca alla teoria esercizi, quiz e attività pratiche. La uso per accompagnare il lavoro in classe e offrire un punto di accesso ai materiali didattici.",
        "technologies": [
          "Next.js",
          "TypeScript",
          "Supabase"
        ],
        "links": [
          {
            "label": "Visita GCProf Academy",
            "url": "https://gcprof-academy.com/"
          }
        ],
        "image": {
          "src": "",
          "alt": ""
        }
      },
      {
        "title": "GC Control Lab",
        "categories": [
          "elettronica",
          "software"
        ],
        "cover": "lab",
        "summary": "Un banco sperimentale per collegare schede, sensori e una dashboard web.",
        "detail": "La dashboard gira su Raspberry Pi. Il banco riunisce nodi ESP32 e Arduino per sperimentare l’acquisizione dei dati e il controllo di dispositivi. Il progetto include esperimenti con LED e pulsanti e una vista live della webcam USB.",
        "technologies": [
          "Raspberry Pi",
          "ESP32",
          "Arduino"
        ],
        "links": [],
        "image": {
          "src": "",
          "alt": ""
        }
      },
      {
        "title": "Python Gaming Lab",
        "categories": [
          "didattica",
          "software"
        ],
        "cover": "python",
        "summary": "Un laboratorio in cui si impara la programmazione a oggetti costruendo un gioco.",
        "detail": "Il percorso parte da esempi eseguibili in Google Colab e introduce classi, oggetti e interazioni attraverso esercizi progressivi. L’obiettivo è rendere visibile l’effetto del codice sulle regole e sul comportamento del gioco.",
        "technologies": [
          "Python",
          "Google Colab",
          "OOP"
        ],
        "links": [],
        "image": {
          "src": "",
          "alt": ""
        }
      }
    ]
  };

  const publishedCv = [
    "# Giuseppe Carnabuci",
    "",
    "**Senior Software Engineer · Docente di Scienze e Tecnologie Informatiche (A041)**",
    "",
    "*Curriculum vitae · Aggiornato a giugno 2026*",
    "",
    "![Foto di Giuseppe Carnabuci](./giuseppe-carnabuci.webp)",
    "",
    "## Profilo professionale",
    "",
    "Professionista motivato e creativo con oltre 25 anni di esperienza in ambito IT. Unisce la passione e la predisposizione all’insegnamento all’esperienza nella progettazione e implementazione di sistemi di visione artificiale embedded e basati su PC (Cognex) e nella progettazione e gestione di sistemi fotovoltaici. Si interessa di blockchain, Internet delle cose (IoT) e intelligenza artificiale.",
    "",
    "## Contatti e informazioni personali",
    "",
    "- **Indirizzo** · Via Grigna 5, 22070 Vertemate con Minoprio (CO), Italia",
    "- **Cellulare** · [+39 338 3089298](tel:+393383089298)",
    "- **E-mail** · [giuseppe.carnabuci@gmail.com](mailto:giuseppe.carnabuci@gmail.com)",
    "- **PEC** · [giuseppe.carnabuci@ingpec.eu](mailto:giuseppe.carnabuci@ingpec.eu)",
    "- **LinkedIn** · [Giuseppe Carnabuci](https://www.linkedin.com/in/giuseppecarnabuci/)",
    "- **Siti web** · [gcprof-academy.com](https://gcprof-academy.com/) · [portfolio.gcprof-academy.com](https://portfolio.gcprof-academy.com/)",
    "- **Cittadinanza** · Italiana",
    "- **Data di nascita** · 12 gennaio 1974",
    "- **Sesso** · Maschile",
    "",
    "## Esperienza professionale",
    "",
    "### Docenza",
    "",
    "**Docente di Scienze e Tecnologie Informatiche (A041)**  ",
    "**Ruolo** · Professore · **Settore** · Insegnamento",
    "",
    "| Periodo | Istituto | Località |",
    "| --- | --- | --- |",
    "| Ottobre 2022 – presente | IIS Jean Monnet | Mariano Comense |",
    "| Settembre 2020 – ottobre 2022 | IIS Majorana | Cesano Maderno |",
    "| Settembre 2019 – agosto 2020 | IPSIA G. Meroni | Lissone |",
    "| Novembre 2018 – giugno 2019 | IPSIA Enzo Ferrari | Monza |",
    "| Ottobre 2017 – giugno 2018 | IIS Luigi Castiglioni | Limbiate |",
    "",
    "### Ingegneria del software e consulenza",
    "",
    "#### Software Engineer · MIT Services s.r.l.",
    "",
    "*Settembre 2016 – aprile 2017*  ",
    "Consulente IT per lo sviluppo .NET presso Click Reply.",
    "",
    "#### Software Engineer · MIT Services s.r.l.",
    "",
    "*Marzo 2016 – settembre 2016*  ",
    "Consulente IT per lo sviluppo su piattaforma Microsoft Dynamics CRM 2011 presso A&A Italia (assicurazioni).",
    "",
    "#### Software Engineer · Freelance",
    "",
    "*Ottobre 2015 – marzo 2016*  ",
    "Attività freelance nel settore IT.",
    "",
    "#### Software Engineer · TEC s.r.l.",
    "",
    "*Febbraio 2012 – ottobre 2015*  ",
    "Vision Systems Engineer presso un COGNEX Partner System Integrator (PSI). Progettazione e realizzazione di sistemi di visione artificiale.",
    "",
    "#### Consulente · Progesa Energia s.r.l.",
    "",
    "*Agosto 2010 – gennaio 2012*  ",
    "Consulenza per la progettazione e la gestione di impianti fotovoltaici connessi alla rete (grid-connected). L’azienda è specializzata nella progettazione e gestione di sistemi avanzati per l’energia.  ",
    "",
    "",
    "#### Consulente IT · Adventum s.r.l.",
    "",
    "*Gennaio 2011 – luglio 2011*  ",
    "Gestione del software di controllo di una turbina eolica in fase di avviamento e supporto al cliente presso il CENER (Centro Nazionale Energie Rinnovabili), Pamplona, Spagna. L’azienda è specializzata nella produzione di sistemi eolici.  ",
    "",
    "#### Consulente IT · Italtel S.p.A.",
    "",
    "*Ottobre 2010 – dicembre 2010*  ",
    "**Settore** · ICT  ",
    "Team leader con responsabilità di analisi, architettura e sviluppo per **RSFB (Radio Site Fiber Backhauling)**, progetto per WIND S.p.A. Applicazione web .NET con funzionalità GIS per calcolare la distanza tra le infrastrutture in fibra di WIND a supporto dei servizi business.  ",
    "**Sito aziendale** · www.italtel.com",
    "",
    "#### Consulente IT · Wizards Consulting Group",
    "",
    "*Febbraio 2010 – ottobre 2010*  ",
    "**Settore** · IT  ",
    "Team leader con responsabilità di analisi, architettura e sviluppo nel rifacimento del portale istituzionale **www.inps.it** su Microsoft SharePoint 2010 per INPS (Istituto Nazionale della Previdenza Sociale).  ",
    "",
    "#### Consulente IT · Italtel S.p.A.",
    "",
    "*Luglio 2008 – gennaio 2010*  ",
    "**Settore** · ICT  ",
    "Software Engineer sui seguenti progetti.",
    "",
    "- **Portale DWI · Telecom Italia** — Analisi e sviluppo di un portale federato per i sistemi di Business Intelligence basato su Oracle BI e WebLogic Portal 10.3.",
    "- **UNICAAI – CRM · Telecom Italia** — Applicazione web Java di interfaccia tra i sistemi Telecom su WebLogic Server.",
    "- **WLF Interface · LINKEM** — Applicazione console .NET per produrre Welcome Letters in PDF tramite il servizio MPX (Mailing PDF over XML) di Poste Italiane, con interfaccia verso Microsoft Dynamics CRM 4.0.",
    "- **GeoRef · Telecom Italia – Accenture** — Simulazione del processo di georeferenziazione dei dati di Inventory Cartografico con .NET e ArcGIS.",
    "- **PMT (Profile Migration Tool) · STC Saudi Telecom Company** — Migrazione dei profili dalle centrali telefoniche di vecchia generazione alle centrali NGN con .NET.",
    "",
    "**Sito aziendale** · www.italtel.com",
    "",
    "#### Software Engineer · Opera21 Holding S.p.A.",
    "",
    "*Aprile 2006 – luglio 2008*  ",
    "**Settore** · IT  ",
    "Java team leader con responsabilità di analisi, architettura e sviluppo sui seguenti progetti.",
    "",
    "- **MasteRevolution · Telecom Italia** — Gestione del ciclo di vita degli impianti di telecomunicazione con J2EE su BEA WebLogic Platform.",
    "- **eHealth · Telecom Italia TN** — Portale web in ambito sanitario.",
    "- **DONET · RFI – TSF** — Gestione della normativa di circolazione della rete ferroviaria italiana. Document management J2EE su FileNet P8 4.0.",
    "- **Repertorio Atti Aziendali · ENI S.p.A. e FileNet – IBM** — Gestione del protocollo aziendale con J2EE su FileNet P8 3.5.",
    "",
    "**Sito aziendale** · www.opera21.it",
    "",
    "#### Software Engineer · CSC Italy",
    "",
    "*Agosto 2004 – aprile 2006*  ",
    "**Settore** · IT  ",
    "Java Developer per **MasteRevolution**, progetto Telecom Italia per la gestione del ciclo di vita degli impianti di telecomunicazione con J2EE su BEA WebLogic Platform.  ",
    "**Sito aziendale** · www.csc.com",
    "",
    "#### Software Engineer · GPA s.r.l.",
    "",
    "*Dicembre 1999 – luglio 2004*  ",
    "**Settore** · IT  ",
    "Analisi e sviluppo per Poste Italiane sui seguenti progetti.",
    "",
    "- **Rilievi Contabili** (VB.NET)",
    "- **GAT Inventory** (Java)",
    "- **CNA (Centro Nazionale Assegni)** (VB.NET)",
    "- **BPF (Buoni Postali Fruttiferi)** (VB.NET)",
    "- **WAM (Web Asset Manager)** (Java)",
    "",
    "Attività di sistemista per il portale B2B **tab2000.it** su piattaforma BroadVision, per ETI – BAT Italia.  ",
    "**Sito aziendale** · www.gpagroup.it",
    "",
    "## Istruzione, abilitazioni e certificazioni",
    "",
    "### Titolo di studio e abilitazione",
    "",
    "- **Abilitazione alla professione di ingegnere** · Università di Roma «La Sapienza» · 9 febbraio 2004. Superamento dell’Esame di Stato.",
    "- **Laurea in Ingegneria Informatica** · Università di Roma «La Sapienza» · 16 dicembre 2002. Votazione **94/110**. Titolo della tesi «Web Services: una tecnologia per l’interoperabilità applicativa».",
    "",
    "### Formazione e certificazioni",
    "",
    "- **ECDL – IT Security** · AICA · Giugno 2019. Sicurezza per gli utilizzatori di tecnologie informatiche e riconoscimento delle minacce quali virus, phishing, hacker, frodi online e furti d’identità.",
    "- **Percorso di formazione docenti – 24 CFU** · Università degli Studi di Milano · Luglio 2018. Crediti formativi universitari e accademici nelle discipline antropo-psico-pedagogiche, metodologie e tecnologie didattiche.",
    "- **MCP (Microsoft Certified Professional)** · Microsoft · Dicembre 2015. MVC Web Applications.",
    "- **Corsi Sistemi di Visione COGNEX** · COGNEX Italia · 2012–2013. In-Sight, VisionPRO, Checker e DataMan.",
    "- **Corso professionale certificato CEPAS** · ENEA (Mesos) · 2010. Progettazione avanzata di impianti fotovoltaici.",
    "- **Certificazione IBM FileNet P8 3.5 Administration** · FileNet – IBM · 2008. Amministrazione di FileNet P8 3.5.",
    "",
    "## Competenze informatiche e tecniche",
    "",
    "| Area | Tecnologie e strumenti |",
    "| --- | --- |",
    "| Intelligenza artificiale | LLM, reti neurali, machine learning, Google Colab, Keras, Anaconda, prompt engineering, sviluppo di agenti AI |",
    "| Application server | Microsoft IIS, Oracle WebLogic Server, JBoss/WildFly, Tomcat |",
    "| Blockchain | Solidity, smart contract, protocollo Bitcoin, ecosistema blockchain |",
    "| DBMS | Oracle 9/10, MySQL, SQL Server, MongoDB |",
    "| E-learning (EMS) | Google Suite |",
    "| ECM | Microsoft SharePoint 2010, FileNet P8 3.5/4.0 |",
    "| Framework e SDK | J2EE, Struts, Spring Boot, Hibernate, Ajax, Node.js, Flask |",
    "| IDE e SDK | Atom, Visual Studio Code, Eclipse, Microsoft Visual Studio .NET |",
    "| IoT | Arduino, Raspberry Pi, ESP32, MQTT |",
    "| Linguaggi e markup | Python, Java, C#, JavaScript, XML, HTML |",
    "| Microsoft | ASP.NET MVC, sviluppo cloud su Azure, SharePoint 2010 |",
    "| Mobile | Android SDK, Xamarin |",
    "| Registrazione audio e DAW | Avid Pro Tools, Logic Pro X, GarageBand, DAW di ogni tipo |",
    "| Networking | Cisco Packet Tracer |",
    "| Sistemi operativi | Linux (tutte le versioni), Windows (tutte le versioni), Mac OS X |",
    "| Fotovoltaico | Software per la simulazione e progettazione di impianti · BlueSol Design, Solarius-PV, PVSYST |",
    "| Portali e CMS | WordPress, Joomla, Moodle |",
    "| SOA | Web Services, Axis, REST, Microsoft WCF, SOAP |",
    "| Controllo di versione | Git, Microsoft TFS |",
    "| Visione artificiale | Software Cognex (In-Sight, VisionPRO), OpenCV |",
    "",
    "## Lingue",
    "",
    "**Madrelingua** · Italiano",
    "",
    "Autovalutazione secondo il Quadro comune europeo di riferimento per le lingue (QCER). [Scala dei livelli](https://europass.europa.eu/it/common-european-framework-reference-language-skills)",
    "",
    "| Lingua | Ascolto | Lettura | Interazione orale | Produzione orale | Scritto |",
    "| --- | --- | --- | --- | --- | --- |",
    "| Inglese | C2 | C2 | C1 | C1 | C1 |",
    "| Francese | B2 | B2 | A2 | A2 | A2 |",
    "| Spagnolo | B2 | B2 | A2 | A2 | A2 |",
    "| Polacco | A2 | A2 | A2 | A2 | A2 |",
    "",
    "**Livelli riportati** · A2 elementare · B2 intermedio · C1 e C2 avanzato",
    "",
    "## Competenze trasversali e artistiche",
    "",
    "- **Sociali** · Lavoro in team, capacità di adattamento e di comunicazione.",
    "- **Organizzative** · Buona attitudine alla gestione di progetti e gruppi.",
    "- **Artistiche** · Studio della chitarra acustica ed elettrica da oltre 30 anni. Competenze nei software di registrazione audio digitale e nelle DAW (Digital Audio Workstation).",
    "- **Sito musicale** · [gcprof.my.canva.site/jh](https://gcprof.my.canva.site/jh)",
    "",
    "## Patenti",
    "",
    "Categorie **A** e **B**.",
    "",
    "## Trattamento dei dati personali e firma",
    "",
    "Autorizzo il trattamento dei miei dati personali ai sensi del Decreto Legislativo 30 giugno 2003, n. 196 «Codice in materia di protezione dei dati personali».",
    "",
    "**Giuseppe Carnabuci**  ",
    "*Firma autografa sostituita a mezzo stampa ai sensi dell’art. 3, c. 2, D.Lgs. n. 39/93.*",
  ].join("\n");

  const socialIcons = {
    "bluesky": "\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 576 512\">\n  \u003c!-- Font Awesome Free 7.1.0 by Fonticons, Inc. Icons licensed under CC BY 4.0. -->\n  \u003cpath d=\"M407.8 294.7c-3.3-.4-6.7-.8-10-1.3 3.4 .4 6.7 .9 10 1.3zM288 227.1C261.9 176.4 190.9 81.9 124.9 35.3 61.6-9.4 37.5-1.7 21.6 5.5 3.3 13.8 0 41.9 0 58.4S9.1 194 15 213.9c19.5 65.7 89.1 87.9 153.2 80.7 3.3-.5 6.6-.9 10-1.4-3.3 .5-6.6 1-10 1.4-93.9 14-177.3 48.2-67.9 169.9 120.3 124.6 164.8-26.7 187.7-103.4 22.9 76.7 49.2 222.5 185.6 103.4 102.4-103.4 28.1-156-65.8-169.9-3.3-.4-6.7-.8-10-1.3 3.4 .4 6.7 .9 10 1.3 64.1 7.1 133.6-15.1 153.2-80.7 5.9-19.9 15-138.9 15-155.5s-3.3-44.7-21.6-52.9c-15.8-7.1-40-14.9-103.2 29.8-66.1 46.6-137.1 141.1-163.2 191.8z\"/>\n\u003c/svg>",
    "email": "\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\">\n  \u003c!-- Font Awesome Free 7.1.0 by Fonticons, Inc. Icons licensed under CC BY 4.0. -->\n  \u003cpath d=\"M48 64c-26.5 0-48 21.5-48 48 0 15.1 7.1 29.3 19.2 38.4l208 156c17.1 12.8 40.5 12.8 57.6 0l208-156c12.1-9.1 19.2-23.3 19.2-38.4 0-26.5-21.5-48-48-48L48 64zM0 196L0 384c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-188-198.4 148.8c-34.1 25.6-81.1 25.6-115.2 0L0 196z\"/>\n\u003c/svg>",
    "facebook": "\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 512\">\n  \u003c!-- Font Awesome Free 7.1.0 by Fonticons, Inc. Icons licensed under CC BY 4.0. -->\n  \u003cpath d=\"M80 299.3l0 212.7 116 0 0-212.7 86.5 0 18-97.8-104.5 0 0-34.6c0-51.7 20.3-71.5 72.7-71.5 16.3 0 29.4 .4 37 1.2l0-88.7C291.4 4 256.4 0 236.2 0 129.3 0 80 50.5 80 159.4l0 42.1-66 0 0 97.8 66 0z\"/>\n\u003c/svg>",
    "github": "\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\">\n  \u003c!-- Font Awesome Free 7.1.0 by Fonticons, Inc. Icons licensed under CC BY 4.0. -->\n  \u003cpath d=\"M173.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3 .3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5 .3-6.2 2.3zm44.2-1.7c-2.9 .7-4.9 2.6-4.6 4.9 .3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM252.8 8c-138.7 0-244.8 105.3-244.8 244 0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1 100-33.2 167.8-128.1 167.8-239 0-138.7-112.5-244-251.2-244zM105.2 352.9c-1.3 1-1 3.3 .7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3 .3 2.9 2.3 3.9 1.6 1 3.6 .7 4.3-.7 .7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3 .7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3 .7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9s4.3 3.3 5.6 2.3c1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z\"/>\n\u003c/svg>",
    "instagram": "\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 448 512\">\n  \u003c!-- Font Awesome Free 7.1.0 by Fonticons, Inc. Icons licensed under CC BY 4.0. -->\n  \u003cpath d=\"M224.3 141a115 115 0 1 0 -.6 230 115 115 0 1 0 .6-230zm-.6 40.4a74.6 74.6 0 1 1 .6 149.2 74.6 74.6 0 1 1 -.6-149.2zm93.4-45.1a26.8 26.8 0 1 1 53.6 0 26.8 26.8 0 1 1 -53.6 0zm129.7 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM399 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z\"/>\n\u003c/svg>",
    "linkedin": "\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 448 512\">\n  \u003c!-- Font Awesome Free 7.1.0 by Fonticons, Inc. Icons licensed under CC BY 4.0. -->\n  \u003cpath d=\"M100.3 448l-92.9 0 0-299.1 92.9 0 0 299.1zM53.8 108.1C24.1 108.1 0 83.5 0 53.8 0 39.5 5.7 25.9 15.8 15.8s23.8-15.8 38-15.8 27.9 5.7 38 15.8 15.8 23.8 15.8 38c0 29.7-24.1 54.3-53.8 54.3zM447.9 448l-92.7 0 0-145.6c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7l0 148.1-92.8 0 0-299.1 89.1 0 0 40.8 1.3 0c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3l0 164.3-.1 0z\"/>\n\u003c/svg>",
    "phone": "\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\">\n  \u003c!-- Font Awesome Free 7.1.0 by Fonticons, Inc. Icons licensed under CC BY 4.0. -->\n  \u003cpath d=\"M160.2 25C152.3 6.1 131.7-3.9 112.1 1.4l-5.5 1.5c-64.6 17.6-119.8 80.2-103.7 156.4 37.1 175 174.8 312.7 349.8 349.8 76.3 16.2 138.8-39.1 156.4-103.7l1.5-5.5c5.4-19.7-4.7-40.3-23.5-48.1l-97.3-40.5c-16.5-6.9-35.6-2.1-47 11.8l-38.6 47.2C233.9 335.4 177.3 277 144.8 205.3L189 169.3c13.9-11.3 18.6-30.4 11.8-47L160.2 25z\"/>\n\u003c/svg>",
    "telegram": "\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\">\n  \u003c!-- Font Awesome Free 7.1.0 by Fonticons, Inc. Icons licensed under CC BY 4.0. -->\n  \u003cpath d=\"M256 8a248 248 0 1 0 0 496 248 248 0 1 0 0-496zM371 176.7c-3.7 39.2-19.9 134.4-28.1 178.3-3.5 18.6-10.3 24.8-16.9 25.4-14.4 1.3-25.3-9.5-39.3-18.7-21.8-14.3-34.2-23.2-55.3-37.2-24.5-16.1-8.6-25 5.3-39.5 3.7-3.8 67.1-61.5 68.3-66.7 .2-.7 .3-3.1-1.2-4.4s-3.6-.8-5.1-.5c-2.2 .5-37.1 23.5-104.6 69.1-9.9 6.8-18.9 10.1-26.9 9.9-8.9-.2-25.9-5-38.6-9.1-15.5-5-27.9-7.7-26.8-16.3 .6-4.5 6.7-9 18.4-13.7 72.3-31.5 120.5-52.3 144.6-62.3 68.9-28.6 83.2-33.6 92.5-33.8 2.1 0 6.6 .5 9.6 2.9 2 1.7 3.2 4.1 3.5 6.7 .5 3.2 .6 6.5 .4 9.8z\"/>\n\u003c/svg>",
    "tiktok": "\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 448 512\">\n  \u003c!-- Font Awesome Free 7.1.0 by Fonticons, Inc. Icons licensed under CC BY 4.0. -->\n  \u003cpath d=\"M448.5 209.9c-44 .1-87-13.6-122.8-39.2l0 178.7c0 33.1-10.1 65.4-29 92.6s-45.6 48-76.6 59.6-64.8 13.5-96.9 5.3-60.9-25.9-82.7-50.8-35.3-56-39-88.9 2.9-66.1 18.6-95.2 40-52.7 69.6-67.7 62.9-20.5 95.7-16l0 89.9c-15-4.7-31.1-4.6-46 .4s-27.9 14.6-37 27.3-14 28.1-13.9 43.9 5.2 31 14.5 43.7 22.4 22.1 37.4 26.9 31.1 4.8 46-.1 28-14.4 37.2-27.1 14.2-28.1 14.2-43.8l0-349.4 88 0c-.1 7.4 .6 14.9 1.9 22.2 3.1 16.3 9.4 31.9 18.7 45.7s21.3 25.6 35.2 34.6c19.9 13.1 43.2 20.1 67 20.1l0 87.4z\"/>\n\u003c/svg>",
    "website": "\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\">\n  \u003c!-- Font Awesome Free 7.1.0 by Fonticons, Inc. Icons licensed under CC BY 4.0. -->\n  \u003cpath d=\"M351.9 280l-190.9 0c2.9 64.5 17.2 123.9 37.5 167.4 11.4 24.5 23.7 41.8 35.1 52.4 11.2 10.5 18.9 12.2 22.9 12.2s11.7-1.7 22.9-12.2c11.4-10.6 23.7-28 35.1-52.4 20.3-43.5 34.6-102.9 37.5-167.4zM160.9 232l190.9 0C349 167.5 334.7 108.1 314.4 64.6 303 40.2 290.7 22.8 279.3 12.2 268.1 1.7 260.4 0 256.4 0s-11.7 1.7-22.9 12.2c-11.4 10.6-23.7 28-35.1 52.4-20.3 43.5-34.6 102.9-37.5 167.4zm-48 0C116.4 146.4 138.5 66.9 170.8 14.7 78.7 47.3 10.9 131.2 1.5 232l111.4 0zM1.5 280c9.4 100.8 77.2 184.7 169.3 217.3-32.3-52.2-54.4-131.7-57.9-217.3L1.5 280zm398.4 0c-3.5 85.6-25.6 165.1-57.9 217.3 92.1-32.7 159.9-116.5 169.3-217.3l-111.4 0zm111.4-48C501.9 131.2 434.1 47.3 342 14.7 374.3 66.9 396.4 146.4 399.9 232l111.4 0z\"/>\n\u003c/svg>",
    "whatsapp": "\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 448 512\">\n  \u003c!-- Font Awesome Free 7.1.0 by Fonticons, Inc. Icons licensed under CC BY 4.0. -->\n  \u003cpath d=\"M380.9 97.1c-41.9-42-97.7-65.1-157-65.1-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480 117.7 449.1c32.4 17.7 68.9 27 106.1 27l.1 0c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3 18.6-68.1-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1s56.2 81.2 56.1 130.5c0 101.8-84.9 184.6-186.6 184.6zM325.1 300.5c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8s-14.3 18-17.6 21.8c-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7s-12.5-30.1-17.1-41.2c-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2s-9.7 1.4-14.8 6.9c-5.1 5.6-19.4 19-19.4 46.3s19.9 53.7 22.6 57.4c2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4s4.6-24.1 3.2-26.4c-1.3-2.5-5-3.9-10.5-6.6z\"/>\n\u003c/svg>",
    "x": "\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 448 512\">\n  \u003c!-- Font Awesome Free 7.1.0 by Fonticons, Inc. Icons licensed under CC BY 4.0. -->\n  \u003cpath d=\"M357.2 48L427.8 48 273.6 224.2 455 464 313 464 201.7 318.6 74.5 464 3.8 464 168.7 275.5-5.2 48 140.4 48 240.9 180.9 357.2 48zM332.4 421.8l39.1 0-252.4-333.8-42 0 255.3 333.8z\"/>\n\u003c/svg>",
    "youtube": "\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 576 512\">\n  \u003c!-- Font Awesome Free 7.1.0 by Fonticons, Inc. Icons licensed under CC BY 4.0. -->\n  \u003cpath d=\"M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48.3-47.8 11.4-42.9 11.4-132.3 11.4-132.3s0-89.4-11.4-132.3zM232.2 337.6l0-162.4 142.7 81.2-142.7 81.2z\"/>\n\u003c/svg>"
  };

  // Contenuti Markdown, link e immagini
  const rasterData = /^data:image\/(?:png|jpeg|webp|gif|avif);base64,[a-z\d+/=]+$/i;
  const markdown = createMarkdownParser();

  function escapeHtml(value) {
    const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return String(value).replace(/[&<>"']/g, (character) => entities[character]);
  }

  function contentUrl(value, kind = "link", base = publicRoot) {
    if (typeof value !== "string" || !value.trim()) return null;

    const cleanValue = value.trim();
    if (kind === "image" && rasterData.test(cleanValue)) return cleanValue;

    try {
      const url = new URL(cleanValue, base);
      if (url.protocol === "https:" || url.protocol === "http:") return url.href;
      if (kind === "link" && ["mailto:", "tel:"].includes(url.protocol)) return url.href;
    } catch {
      return null;
    }
    return null;
  }

  function createMarkdownParser(imageBase) {
    return new Marked().use({
      renderer: {
        html(token) {
          return escapeHtml(token.text);
        },
        link({ href, title, tokens }) {
          const label = this.parser.parseInline(tokens);
          const url = contentUrl(href);
          const tooltip = title ? ` title="${escapeHtml(title)}"` : "";
          return url ? `<a href="${escapeHtml(url)}"${tooltip}>${label}</a>` : label;
        },
        image({ href, title, text }) {
          const src = imageBase && contentUrl(href, "image", imageBase);
          if (!src) return escapeHtml(text);

          const caption = title ? ` title="${escapeHtml(title)}"` : "";
          return `<img src="${escapeHtml(src)}" alt="${escapeHtml(text)}"${caption}>`;
        }
      }
    });
  }

  function openExternalLinkInNewTab(link) {
    const isWebLink = link.protocol === "https:" || link.protocol === "http:";
    if (!isWebLink || link.origin === window.location.origin) return;

    link.target = "_blank";
    link.relList.add("noopener");
  }

  function markdownInto(element, source, { imageBase } = {}) {
    const input = String(source ?? "").trim().replace(/^[\u200B-\u200F\uFEFF]/, "");
    const parser = imageBase ? createMarkdownParser(imageBase) : markdown;
    element.innerHTML = parser.parse(input);
    element.querySelectorAll("a[href]").forEach(openExternalLinkInNewTab);
    element.hidden = !input;
  }

  function node(tag, className = "", text = "") {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
  }

  function addLinks(container, links, appearance = "button", makeIcon) {
    const elements = [];
    for (const link of links) {
      const { label, url } = link;
      const href = contentUrl(url);
      if (!label.trim() || !href) continue;

      const style = elements.length ? "button button-secondary" : "button button-primary";
      const anchor = node("a", appearance === "button" ? style : "text-link", label);
      anchor.href = href;
      openExternalLinkInNewTab(anchor);
      const icon = makeIcon?.(link, href);
      if (icon) {
        anchor.classList.add("with-contact-icon");
        anchor.prepend(icon);
      }
      elements.push(anchor);
    }
    container.replaceChildren(...elements);
    container.hidden = !elements.length;
  }

  function setImage(image, data) {
    const source = contentUrl(data?.src, "image");
    if (!source) {
      image.removeAttribute("src");
      return false;
    }
    image.alt = data.alt || "";
    image.src = source;
    return true;
  }

  // Icone dei contatti
  const socialPlatforms = [
    ["linkedin", "LinkedIn", ["linkedin.com"]],
    ["github", "GitHub", ["github.com"]],
    ["youtube", "YouTube", ["youtube.com", "youtu.be", "youtube-nocookie.com"]],
    ["instagram", "Instagram", ["instagram.com"]],
    ["facebook", "Facebook", ["facebook.com", "fb.com", "fb.me"]],
    ["x", "X", ["x.com", "twitter.com"]],
    ["telegram", "Telegram", ["t.me", "telegram.me", "telegram.org"]],
    ["whatsapp", "WhatsApp", ["wa.me", "whatsapp.com"]],
    ["tiktok", "TikTok", ["tiktok.com"]],
    ["bluesky", "Bluesky", ["bsky.app", "bsky.social"]]
  ];

  const genericIcons = [
    ["email", "Email"],
    ["phone", "Telefono"],
    ["website", "Sito web"]
  ];

  const contactIconChoices = [
    ["auto", "Automatica (in base all’indirizzo)"],
    ["none", "Nessuna icona"],
    ...socialPlatforms.map(([icon, label]) => [icon, label]),
    ...genericIcons
  ];

  const displayIcons = new Set(contactIconChoices.slice(2).map(([icon]) => icon));

  function contactIconName(selection, href) {
    if (selection === "none") return null;
    if (displayIcons.has(selection)) return selection;

    try {
      const url = new URL(href);
      if (url.protocol === "mailto:") return "email";
      if (url.protocol === "tel:") return "phone";
      if (url.protocol !== "http:" && url.protocol !== "https:") return null;

      const host = url.hostname.replace(/\.$/, "");
      const match = socialPlatforms.find(([, , domains]) =>
        domains.some((domain) => host === domain || host.endsWith(`.${domain}`))
      );
      return match?.[0] ?? "website";
    } catch {
      return null;
    }
  }

  function contactIcon(selection, href) {
    const name = contactIconName(selection, href);
    if (!name) return null;

    const icon = node("span", "contact-icon");
    icon.setAttribute("aria-hidden", "true");
    icon.dataset.icon = name;
    const source = encodeURIComponent(socialIcons[name]);
    icon.style.setProperty("--contact-icon", `url("data:image/svg+xml,${source}")`);
    return icon;
  }

  // Navigazione responsive
  function setupMobileNavigation(toggle, navigation, signal) {
    const firstLink = navigation.querySelector("a[href]");
    if (!firstLink) {
      toggle.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      navigation.hidden = true;
      return;
    }

    const compact = matchMedia("(max-width: 52rem)");

    function setOpen(open) {
      toggle.hidden = !compact.matches;
      navigation.hidden = compact.matches && !open;
      toggle.setAttribute("aria-expanded", String(compact.matches && open));
    }

    function isOpen() {
      return toggle.getAttribute("aria-expanded") === "true";
    }

    toggle.addEventListener("click", () => setOpen(!isOpen()), { signal });

    navigation.addEventListener("click", (event) => {
      const link = event.target.closest("a[href]");
      if (!link || !isOpen() || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      setOpen(false);
    }, { signal });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !isOpen()) return;

      event.preventDefault();
      setOpen(false);
      toggle.focus();
    }, { signal });

    function closeOutside(event) {
      if (isOpen() && !navigation.contains(event.target) && !toggle.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("click", closeOutside, { signal });
    document.addEventListener("focusin", closeOutside, { signal });

    compact.addEventListener("change", () => {
      const focused = document.activeElement;
      setOpen(false);
      if (compact.matches && navigation.contains(focused)) toggle.focus();
      if (!compact.matches && focused === toggle) firstLink.focus();
    }, { signal });

    setOpen(false);
  }

  // Galleria degli interessi
  function interestGalleryItems(interests) {
    if (Array.isArray(interests.gallery)) return interests.gallery;
    if (!interests.image?.src?.trim()) return [];

    return [{
      title: "",
      caption: interests.caption ?? "",
      image: {
        src: interests.image.src,
        alt: interests.image.alt ?? ""
      }
    }];
  }

  function photoCard(item) {
    const photo = node("img", "gallery-image");
    photo.loading = "lazy";
    photo.decoding = "async";
    if (!setImage(photo, item.image)) return null;

    const card = node("li", "gallery-card");
    const figure = node("figure");
    figure.append(photo);
    if (item.title || item.caption) {
      const label = node("figcaption", "gallery-caption");
      if (item.title) label.append(node("strong", "", item.title));
      if (item.caption) label.append(node("p", "", item.caption));
      figure.append(label);
    }
    card.append(figure);
    return card;
  }

  function setupInterestGallery(gallery, interests, signal) {
    const track = gallery.querySelector(".gallery-track");
    const controls = gallery.querySelector(".gallery-controls");
    const cards = interestGalleryItems(interests).map(photoCard).filter(Boolean);
    gallery.hidden = !cards.length;
    gallery.dataset.count = String(cards.length);
    gallery.closest(".interests-layout").classList.toggle("without-image", !cards.length);
    gallery.closest(".interests-layout").classList.toggle("with-gallery", cards.length > 1);
    controls.hidden = true;
    track.tabIndex = -1;
    track.replaceChildren(...cards);
    track.scrollLeft = 0;

    if (!cards.length) return;

    const title = gallery.querySelector("h3");
    title.textContent = interests.galleryTitle?.trim() || "Galleria fotografica";
    if (cards.length === 1) return;

    const previous = controls.querySelector("[data-direction='-1']");
    const next = controls.querySelector("[data-direction='1']");
    const position = controls.querySelector(".gallery-position");

    function update() {
      const maxScroll = track.scrollWidth - track.clientWidth;
      const hasOverflow = maxScroll > 2;
      controls.hidden = !hasOverflow;
      track.tabIndex = hasOverflow ? 0 : -1;
      if (!hasOverflow) return;

      previous.setAttribute("aria-disabled", String(track.scrollLeft <= 2));
      next.setAttribute("aria-disabled", String(track.scrollLeft >= maxScroll - 2));

      const viewport = track.getBoundingClientRect();
      const visible = cards.map((card, index) => {
        const bounds = card.getBoundingClientRect();
        const overlap = Math.min(bounds.right, viewport.right) - Math.max(bounds.left, viewport.left);
        return overlap >= bounds.width / 2 ? index + 1 : 0;
      }).filter(Boolean);
      if (!visible.length) return;

      const first = visible[0];
      const last = visible.at(-1);
      const range = first === last ? first : `${first}–${last}`;
      const status = `${range} di ${cards.length}`;
      if (position.textContent !== status) position.textContent = status;
    }

    function scrollTo(left) {
      const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
      track.scrollTo({ left, behavior });
    }

    function step(direction) {
      const distance = cards[1].offsetLeft - cards[0].offsetLeft;
      scrollTo(track.scrollLeft + direction * distance);
    }

    for (const button of [previous, next]) {
      button.addEventListener("click", () => {
        if (button.getAttribute("aria-disabled") !== "true") step(Number(button.dataset.direction));
      }, { signal });
    }
    track.addEventListener("scroll", update, { passive: true, signal });
    track.addEventListener("keydown", (event) => {
      const actions = {
        ArrowLeft: () => step(-1),
        ArrowRight: () => step(1),
        Home: () => scrollTo(0),
        End: () => scrollTo(track.scrollWidth)
      };
      if (!Object.hasOwn(actions, event.key)) return;
      event.preventDefault();
      actions[event.key]();
    }, { signal });
    const observer = new ResizeObserver(update);
    observer.observe(track);
    signal.addEventListener("abort", () => observer.disconnect(), { once: true });
    update();
  }

  // Portfolio e filtri
  const sectionIds = { path: "percorso", projects: "progetti", interests: "interessi", contact: "contatti" };
  const grid = get("project-grid");
  const filters = get("project-filters");
  const dialog = get("project-dialog");
  const template = get("project-card-template");

  function setText(id, value) {
    const element = get(id);
    element.textContent = value ?? "";
    element.hidden = !value;
  }

  function setTags(list, values) {
    list.replaceChildren(...values.filter(Boolean).map((value) => node("li", "", value)));
    list.hidden = !list.childElementCount;
  }

  function setupSections({ sectionOrder, sections, cv }) {
    const navigation = get("site-navigation");
    navigation.replaceChildren();
    for (const key of new Set([...sectionOrder, ...Object.keys(sectionIds)])) {
      if (!Object.hasOwn(sectionIds, key)) continue;

      const data = sections[key];
      const section = get(sectionIds[key]);
      get("contenuto").insertBefore(section, get("load-error"));
      section.hidden = !data.enabled;
      if (!data.enabled) continue;

      setText(`${key}-title`, data.title);
      markdownInto(get(`${key}-body`), data.body);
      if (data.nav) {
        const item = node("li");
        const link = node("a", "", data.nav);
        link.href = `#${section.id}`;
        item.append(link);
        navigation.append(item);
      }
    }

    if (!sections.path.enabled && cv.show && cv.enabled) {
      const item = node("li");
      const link = node("a", "", cv.openLabel);
      link.href = "#cv";
      item.append(link);
      navigation.append(item);
    }
  }

  function setupHero({ hero, sections }) {
    setText("hero-name", hero.name);
    setText("hero-role", hero.role);
    markdownInto(get("hero-body"), hero.body);
    const frame = get("portrait-frame");
    frame.hidden = !setImage(frame.querySelector("img"), hero.image);
    frame.closest(".hero-layout").classList.toggle("without-image", frame.hidden);

    setText("hero-path", sections.path.enabled ? hero.pathLabel : "");
    setText("hero-projects", sections.projects.enabled ? hero.projectsLabel : "");
    get("hero-actions").hidden = get("hero-path").hidden && get("hero-projects").hidden;
  }

  function setupPath(path, cv) {
    const cards = path.entries.map((entry) => {
      const card = node("article", "path-card");
      if (entry.label) card.append(node("p", "eyebrow", entry.label));
      if (entry.title) card.append(node("h3", "", entry.title));
      const copy = node("div", "prose");
      const links = node("div", "path-links");
      markdownInto(copy, entry.body);
      addLinks(links, entry.links, "text");
      card.append(copy, links);
      return card;
    });
    get("path-grid").replaceChildren(...cards);
    get("path-grid").hidden = !cards.length;

    get("cv-row").hidden = !cv.show;
    setText("cv-title", cv.title);
    markdownInto(get("cv-status"), cv.enabled ? cv.intro : cv.unavailable);
    setText("cv-open", cv.enabled ? cv.openLabel : "");
  }

  function openProject(project, labels, site) {
    setText("project-dialog-title", project.title);
    setText("project-dialog-category", labels);
    setText("project-dialog-heading", project.detail.trim() ? site.detailLabel : "");
    markdownInto(get("project-dialog-summary"), project.summary);
    markdownInto(get("project-dialog-detail"), project.detail);
    setTags(get("project-dialog-technologies"), project.technologies);
    addLinks(get("project-dialog-links"), project.links);
    dialog.showModal();
  }

  function projectCard(project, categoryNames, site) {
    const card = template.content.firstElementChild.cloneNode(true);
    const labels = project.categories.map((key) => categoryNames.get(key)).filter(Boolean).join(" · ");
    const cover = card.querySelector(".project-cover");
    const custom = setImage(cover.querySelector(".cover-image"), project.image);
    cover.dataset.cover = custom ? "image" : project.cover;
    cover.hidden = cover.dataset.cover === "none";
    card.querySelector(".project-category").textContent = labels;
    card.querySelector(".project-category").hidden = !labels;
    card.querySelector("h3").textContent = project.title;
    markdownInto(card.querySelector(".project-summary"), project.summary);
    setTags(card.querySelector(".tag-list"), project.technologies);

    const button = card.querySelector(".project-open");
    button.textContent = site.projectLabel;
    button.setAttribute("aria-label", `${site.projectLabel} ${project.title}`);
    button.addEventListener("click", () => openProject(project, labels, site));
    return card;
  }

  function setupProjects(config) {
    const { projects, categories, site } = config;
    const names = new Map(categories.map(({ id, label }) => [id, label]));
    const entries = [{ id: "", label: "Tutti" }, ...categories.filter(({ id }) => projects.some((project) => project.categories.includes(id)))];
    const controls = entries.map(({ id, label }) => {
      const button = node("button", "filter-button", label);
      button.type = "button";
      button.addEventListener("click", () => selectCategory(id));
      return { id, button };
    });

    function selectCategory(id) {
      const visible = id ? projects.filter((project) => project.categories.includes(id)) : projects;
      for (const control of controls) control.button.setAttribute("aria-pressed", String(control.id === id));
      grid.replaceChildren(...visible.map((project) => projectCard(project, names, site)));
      const count = visible.length === 1 ? "1 progetto" : `${visible.length} progetti`;
      get("project-status").textContent = visible.length ? (id ? `${count} · ${names.get(id)}` : count) : "Nessun progetto da mostrare.";
    }

    filters.replaceChildren(...controls.map(({ button }) => button));
    filters.hidden = controls.length < 2;
    selectCategory("");
  }

  let portfolioListeners;

  function renderPortfolio(config, isDraft) {
    portfolioListeners?.abort();
    portfolioListeners = new AbortController();
    const { signal } = portfolioListeners;
    const { site, sections, cv } = config;

    document.title = site.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = site.description;
    get("preview-banner").hidden = !isDraft;
    get("load-error").hidden = true;
    get("brand-mark").alt = site.initials || "GC";
    setText("brand-label", site.brand);
    get("brand-label").closest("a").setAttribute("aria-label", site.brand || site.title);
    setText("footer-text", site.footer);
    setText("footer-link", site.topLabel);

    setupHero(config);
    setupSections(config);
    setupMobileNavigation(get("menu-toggle"), get("primary-navigation"), signal);
    if (sections.path.enabled) setupPath(sections.path, cv);
    if (sections.projects.enabled) setupProjects(config);
    if (sections.interests.enabled) {
      setupInterestGallery(get("interests-gallery"), sections.interests, signal);
      addLinks(get("interests-links"), sections.interests.links, "text");
    }
    addLinks(get("contact-links"), config.contacts, "button", (link, href) => contactIcon(link.icon, href));
  }

  // CV e navigazione fra le viste
  let activeDraft = null;
  let lastHomeConfig = null;
  let currentView = "";
  const views = ["portfolio", "cv", "editor"];
  const cvImageBase = new URL("content/cv.md", publicRoot);

  function renderCv(config, isDraft, markdown) {
    const view = get("cv-document");
    const message = get("cv-message");
    const printButton = get("cv-print");
    const printInfo = get("cv-print-info");

    document.title = `${config.cv.title} · ${config.site.brand}`;
    get("cv-preview-banner").hidden = !isDraft;
    get("cv-back").textContent = config.cv.backLabel || "Torna al portfolio";
    get("cv-back").href = config.sections.path.enabled ? "#percorso" : "#inizio";
    printButton.textContent = config.cv.printLabel || "Esporta in PDF";

    const source = markdown.trim();
    const available = Boolean(source && (isDraft || (config.cv.show && config.cv.enabled)));
    if (available) {
      markdownInto(view, source, { imageBase: cvImageBase });
      message.hidden = true;
    } else {
      view.replaceChildren();
      view.hidden = true;
      const fallback = config.cv.unavailable || "Il curriculum non è ancora disponibile.";
      markdownInto(message, isDraft ? "Il curriculum è ancora vuoto." : fallback);
    }
    printButton.hidden = !available;
    printInfo.hidden = !available;
  }

  function route(hash, moveFocus = false) {
    const nextView = hash === "#cv" ? "cv" : hash === "#editor" ? "editor" : "portfolio";
    const config = activeDraft?.config ?? publishedConfig;
    const viewChanged = currentView !== nextView;

    if (viewChanged) {
      for (const name of views) get(`${name}-view`).hidden = name !== nextView;
      for (const name of views) document.documentElement.classList.toggle(`${name}-page`, name === nextView);
      currentView = nextView;
    }

    if (nextView === "portfolio") {
      if (config !== lastHomeConfig) {
        renderPortfolio(config, Boolean(activeDraft));
        lastHomeConfig = config;
      } else {
        document.title = config.site.title;
      }
    } else if (nextView === "cv") {
      renderCv(config, Boolean(activeDraft), activeDraft?.cvMarkdown ?? publishedCv);
    } else {
      document.title = `Editor · ${config.site.brand}`;
    }

    if (viewChanged && moveFocus) {
      if (nextView === "cv" || nextView === "editor") {
        window.scrollTo({ top: 0, behavior: "instant" });
        get(nextView === "cv" ? "cv-main" : "editor-title").focus({ preventScroll: true });
      } else {
        const section = hash === "#inizio" ? get("inizio") : get(hash.slice(1));
        (section?.matches("[tabindex]") ? section : get("contenuto")).focus({ preventScroll: true });
        section?.scrollIntoView();
      }
    }
  }

  function navigate(hash) {
    route(hash, true);
    if (location.hash !== hash) location.hash = hash;
  }

  function initializeLiveCodes() {
    document.documentElement.lang = "it";
    document.body.id = "inizio";
    editor.initialize();
    get("cv-print").addEventListener("click", async () => {
      const printButton = get("cv-print");
      printButton.disabled = true;
      try {
        const images = [...get("cv-document").querySelectorAll("img")];
        await Promise.allSettled(images.map((image) => image.decode()));
        if (currentView === "cv") window.print();
      } finally {
        printButton.disabled = false;
      }
    });
    document.addEventListener("click", (event) => {
      const link = event.target.closest("a[href^='#']");
      if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      if (currentView === "portfolio" && link.hash !== "#cv" && link.hash !== "#editor") return;
      event.preventDefault();
      navigate(link.hash);
    });
    window.addEventListener("hashchange", () => route(location.hash, true));

    const icon = document.createElement("link");
    icon.rel = "icon";
    icon.href = new URL("assets/gc-icon.webp", publicRoot).href;
    document.head.append(icon);
    route(location.hash);
  }

  // Editor dei contenuti
  const editor = (() => {
    const panel = get("editor-panel");
    const tabs = get("editor-nav");
    const state = { config: null, cvMarkdown: "" };
    let currentTab = "profile";
    let saveTimer;

    const sectionNames = {
      path: "Percorso", projects: "Progetti", interests: "Interessi", contact: "Contatti"
    };
    const tabNames = { profile: "Profilo", sections: "Sezioni", projects: "Progetti", contact: "Contatti e social", cv: "Curriculum" };

    function announce(message, error = false) {
      const status = get("editor-status");
      status.textContent = message;
      status.dataset.error = String(error);
    }

    function saveDraft(message = "Bozza salvata in questo browser.") {
      clearTimeout(saveTimer);
      try {
        localStorage.setItem(previewKey, JSON.stringify(state));
        announce(message);
        return true;
      } catch {
        announce("Bozza attiva in questa sessione. Scarica i file per ritrovarla dopo la chiusura.", true);
        return false;
      }
    }

    function changed() {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(saveDraft, 250);
    }

    function button(label, action, appearance = "secondary") {
      const control = node("button", `button button-${appearance}`, label);
      control.type = "button";
      control.addEventListener("click", action);
      return control;
    }

    function field(label, target, key, options = {}) {
      const { kind = "input", values = [], rows = 3, onValue } = options;
      const wrapper = node("label", kind === "checkbox" ? "editor-field editor-toggle" : "editor-field");
      const control = node(kind === "textarea" || kind === "select" ? kind : "input");
      if (kind === "select") {
        for (const [value, text] of values) {
          const option = node("option", "", text);
          option.value = value;
          control.append(option);
        }
      } else if (kind === "textarea") {
        control.rows = rows;
      } else {
        control.type = kind === "checkbox" ? "checkbox" : "text";
      }
      if (kind === "checkbox") {
        control.checked = Boolean(target[key]);
        wrapper.append(control, node("span", "", label));
      } else {
        control.value = target[key] ?? "";
        wrapper.append(node("span", "", label), control);
      }

      control.addEventListener("input", () => {
        target[key] = kind === "checkbox" ? control.checked : control.value;
        onValue?.(target[key]);
        changed();
      });
      return wrapper;
    }

    function textFields(target, definitions) {
      const wrap = node("div", "editor-fields");
      for (const [key, label, kind] of definitions) wrap.append(field(label, target, key, { kind }));
      return wrap;
    }

    function card(title, ...children) {
      const block = node("section", "editor-card");
      block.append(node("h3", "", title), ...children);
      return block;
    }

    function move(items, from, to) {
      const [item] = items.splice(from, 1);
      items.splice(to, 0, item);
    }

    function itemList(items, options) {
      const list = node("div", "editor-items");
      function draw(focusIndex = -1) {
        list.replaceChildren();
        items.forEach((item, index) => {
          const details = node("details", "item");
          details.open = focusIndex === index;
          const summary = node("summary", "", options.label(item));
          details.append(summary, options.render(item, () => { summary.textContent = options.label(item); }));
          const controls = node("div", "item-controls");
          const up = button("Sposta su", () => {
            move(items, index, index - 1);
            changed();
            draw(index - 1);
          });
          up.disabled = index === 0;
          const down = button("Sposta giù", () => {
            move(items, index, index + 1);
            changed();
            draw(index + 1);
          });
          down.disabled = index === items.length - 1;
          const remove = button("Rimuovi", () => {
            options.beforeRemove?.(item);
            items.splice(index, 1);
            changed();
            draw(Math.min(index, items.length - 1));
          });
          controls.append(up, down, remove);
          details.append(controls);
          list.append(details);
          if (focusIndex === index) summary.focus();
        });
        list.append(button(options.addLabel, () => {
          items.push(options.create());
          changed();
          draw(items.length - 1);
        }));
      }
      draw();
      return list;
    }

    function linkList(links, { withIcons = false } = {}) {
      return itemList(links, {
        label: (link) => link.label || "Nuovo collegamento",
        addLabel: "Aggiungi collegamento",
        create: () => withIcons ? { label: "", url: "", icon: "auto" } : { label: "", url: "" },
        render: (link, update) => {
          const group = node("div", "editor-fields");
          const iconPreview = node("div", "editor-note editor-contact-icon");

          function updateIcon() {
            if (!withIcons) return;
            const icon = contactIcon(link.icon, contentUrl(link.url, "link", publicRoot));
            iconPreview.replaceChildren(...(icon ? [icon, node("span", "", "Anteprima icona")] : []));
            iconPreview.hidden = !icon;
          }

          group.append(
            field("Etichetta", link, "label", { onValue: update }),
            field("Indirizzo web, email o telefono", link, "url", { onValue: updateIcon })
          );
          if (withIcons) {
            if (!contactIconChoices.some(([icon]) => icon === link.icon)) link.icon = "auto";
            group.append(field("Icona del contatto", link, "icon", {
              kind: "select", values: contactIconChoices, onValue: updateIcon
            }), iconPreview);
            updateIcon();
          }
          return group;
        }
      });
    }

    function imageFields(image) {
      const group = node("div", "editor-fields");
      const preview = node("img", "editor-image");
      preview.alt = "";
      function updatePreview(value) {
        const source = contentUrl(value, "image", publicRoot);
        preview.hidden = !source;
        if (source) preview.src = source;
        else preview.removeAttribute("src");
      }
      const imageUrl = field("Indirizzo immagine o percorso in assets", image, "src", { onValue: updatePreview });
      const upload = node("label", "editor-field");
      const picker = node("input");
      picker.type = "file";
      picker.accept = "image/png,image/jpeg,image/webp,image/avif,image/gif";
      upload.append(node("span", "", "Oppure scegli un’immagine dal PC"), picker);
      picker.addEventListener("change", async () => {
        const file = picker.files[0];
        if (!file) return;

        try {
          if (file.size > 15 * 1024 * 1024) throw new Error("Scegli un’immagine sotto i 15 MB.");
          const bitmap = await createImageBitmap(file);
          const canvas = node("canvas");
          const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
          canvas.width = Math.max(1, Math.round(bitmap.width * scale));
          canvas.height = Math.max(1, Math.round(bitmap.height * scale));
          canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
          bitmap.close();
          image.src = canvas.toDataURL("image/webp", 0.84);
          imageUrl.querySelector("input").value = image.src;
          updatePreview(image.src);
          changed();
        } catch (error) {
          announce(error.message || "Impossibile leggere l’immagine.", true);
        } finally {
          picker.value = "";
        }
      });
      group.append(imageUrl, upload, field("Testo alternativo dell’immagine", image, "alt"), preview);
      updatePreview(image.src);
      return group;
    }

    function profile() {
      const { site, hero } = state.config;
      panel.append(
        card("Identità del sito", textFields(site, [
          ["title", "Titolo della scheda del browser"], ["description", "Descrizione della pagina"],
          ["brand", "Nome nel menu"], ["initials", "Iniziali del marchio"],
          ["footer", "Testo del piè di pagina"], ["topLabel", "Etichetta per tornare all’inizio"]
        ])),
        card("Presentazione", textFields(hero, [
          ["name", "Nome in copertina", "textarea"], ["role", "Ruolo"],
          ["body", "Introduzione in Markdown", "textarea"], ["pathLabel", "Pulsante Percorso"],
          ["projectsLabel", "Pulsante Progetti"]
        ]), imageFields(hero.image))
      );
    }

    function sectionFields(section) {
      return textFields(section, [
        ["enabled", "Mostra questa sezione", "checkbox"], ["nav", "Etichetta nel menu"],
        ["title", "Titolo"], ["body", "Testo in Markdown", "textarea"]
      ]);
    }

    function galleryFields(interests) {
      interests.gallery = interestGalleryItems(interests);
      return card("Galleria fotografica degli interessi",
        node("p", "editor-note", "Aggiungi e riordina le card. Per ogni foto puoi scegliere un file, indicare un indirizzo e scrivere titolo, didascalia e testo alternativo."),
        field("Titolo della galleria", interests, "galleryTitle"),
        itemList(interests.gallery, {
          label: (photo) => photo.title || photo.caption || photo.image.alt || "Nuova foto",
          addLabel: "Aggiungi foto",
          create: () => ({ title: "", caption: "", image: { src: "", alt: "" } }),
          render: (photo, update) => {
            const fields = node("div", "editor-fields");
            fields.append(
              field("Titolo della card", photo, "title", { onValue: update }),
              field("Didascalia della foto", photo, "caption", { kind: "textarea", onValue: update }),
              imageFields(photo.image)
            );
            return fields;
          }
        })
      );
    }

    function pageSections() {
      const { sectionOrder, sections } = state.config;
      const order = node("div", "editor-items");

      function drawOrder() {
        order.replaceChildren();
        sectionOrder.forEach((key, index) => {
          const row = node("div", "actions");
          const up = button(`Sposta ${sectionNames[key]} su`, () => {
            move(sectionOrder, index, index - 1);
            changed();
            drawOrder();
          });
          const down = button(`Sposta ${sectionNames[key]} giù`, () => {
            move(sectionOrder, index, index + 1);
            changed();
            drawOrder();
          });
          up.disabled = index === 0;
          down.disabled = index === sectionOrder.length - 1;
          row.append(up, down);
          order.append(row);
        });
      }
      drawOrder();

      panel.append(
        card("Ordine in pagina", order),
        card("Percorso", sectionFields(sections.path), itemList(sections.path.entries, {
          label: (entry) => entry.title || "Nuova tappa",
          addLabel: "Aggiungi tappa del percorso",
          create: () => ({ label: "", title: "", body: "", links: [] }),
          render: (entry, update) => {
            const fields = node("div", "editor-fields");
            fields.append(
              field("Tipo di esperienza", entry, "label"),
              field("Titolo della tappa", entry, "title", { onValue: update }),
              field("Descrizione in Markdown", entry, "body", { kind: "textarea" }),
              linkList(entry.links)
            );
            return fields;
          }
        })),
        card("Interessi", sectionFields(sections.interests), linkList(sections.interests.links)),
        galleryFields(sections.interests)
      );
    }

    function projectCategories(project) {
      const fields = node("fieldset", "category-selector");
      fields.append(node("legend", "", "Categorie del progetto"));
      for (const category of state.config.categories) {
        const label = node("label", "editor-field editor-toggle");
        const control = node("input");
        control.type = "checkbox";
        control.checked = project.categories.includes(category.id);
        control.addEventListener("input", () => {
          project.categories = control.checked
            ? [...new Set([...project.categories, category.id])]
            : project.categories.filter((id) => id !== category.id);
          changed();
        });
        label.append(control, node("span", "", category.label || "Categoria senza nome"));
        fields.append(label);
      }
      return fields;
    }

    function projectFields(project, update) {
      const group = node("div", "editor-fields");
      const tags = { text: project.technologies.join("\n") };
      group.append(
        field("Titolo del progetto", project, "title", { onValue: update }),
        projectCategories(project),
        field("Copertina predefinita", project, "cover", {
          kind: "select", values: [["none", "Nessuna"], ["academy", "Logo Academy"], ["lab", "Elettronica"], ["python", "Gaming"]]
        }),
        imageFields(project.image),
        field("Sintesi in Markdown", project, "summary", { kind: "textarea" }),
        field("Dettagli in Markdown", project, "detail", { kind: "textarea" }),
        field("Tecnologie, una per riga", tags, "text", {
          kind: "textarea", onValue: (value) => { project.technologies = value.split("\n").map((item) => item.trim()).filter(Boolean); }
        }),
        linkList(project.links)
      );
      return group;
    }

    function projectsPage() {
      const { sections, categories, projects, site } = state.config;
      const list = itemList(projects, {
        label: (project) => project.title || "Nuovo progetto",
        addLabel: "Aggiungi progetto",
        create: () => ({ title: "", categories: [], cover: "none", image: { src: "", alt: "" }, summary: "", detail: "", technologies: [], links: [] }),
        render: projectFields
      });
      const categoriesList = itemList(categories, {
        label: (category) => category.label || "Nuova categoria",
        addLabel: "Aggiungi categoria",
        create: () => ({ id: `cat-${crypto.randomUUID()}`, label: "" }),
        beforeRemove: (category) => {
          for (const project of projects) {
            project.categories = project.categories.filter((id) => id !== category.id);
          }
        },
        render: (category, update) => field("Nome della categoria", category, "label", { onValue: update })
      });
      categoriesList.addEventListener("input", () => { refreshCategoryChoices(); });
      categoriesList.addEventListener("click", () => { refreshCategoryChoices(); });

      function refreshCategoryChoices() {
        const selectors = list.querySelectorAll(".category-selector");
        projects.forEach((project, index) => selectors[index].replaceWith(projectCategories(project)));
      }

      panel.append(
        card("Impostazioni del catalogo", sectionFields(sections.projects), textFields(site, [
          ["projectLabel", "Etichetta del pulsante di apertura"], ["detailLabel", "Titolo dei dettagli"]
        ])),
        card("Categorie", categoriesList),
        card("Schede progetto", list)
      );
    }

    function contact() {
      panel.append(
        card("Sezione Contatti", sectionFields(state.config.sections.contact)),
        card("Contatti e social", node("p", "editor-note", "Scegli un’icona o lascia che il sito la riconosca dall’indirizzo. Usa mailto: per l’email e tel: per il telefono."),
          linkList(state.config.contacts, { withIcons: true }))
      );
    }

    function cvPage() {
      const editor = field("Testo del CV in Markdown", state, "cvMarkdown", { kind: "textarea", rows: 18 });
      editor.querySelector("textarea").classList.add("cv-source");
      const mdFile = node("input");
      mdFile.type = "file";
      mdFile.accept = ".md,.markdown,.txt,text/plain,text/markdown";
      mdFile.hidden = true;
      mdFile.addEventListener("change", async () => {
        try {
          if (!mdFile.files[0]) return;
          state.cvMarkdown = await mdFile.files[0].text();
          saveDraft();
          cvEditorValue();
        } catch {
          announce("Il file Markdown non è stato letto.", true);
        } finally {
          mdFile.value = "";
        }
      });

      function cvEditorValue() {
        editor.querySelector("textarea").value = state.cvMarkdown;
      }

      const controls = node("div", "actions");
      controls.append(
        button("Importa Markdown", () => mdFile.click()),
        button("Anteprima CV", () => preview("#cv")),
        button("Scarica Markdown", downloadCv)
      );
      panel.append(
        card("Visibilità", node("p", "editor-note", "Usa l’anteprima per valutare ed esportare una bozza. Se vuoi trasferirla al tuo sito, scarica sia i contenuti sia il Markdown."),
          textFields(state.config.cv, [
            ["show", "Mostra il riquadro CV nel percorso", "checkbox"],
            ["enabled", "Mostra il CV nella versione pubblicata", "checkbox"], ["title", "Titolo del CV"],
            ["intro", "Descrizione del CV disponibile in Markdown", "textarea"],
            ["unavailable", "Messaggio prima della pubblicazione in Markdown", "textarea"],
            ["openLabel", "Etichetta per aprire il CV"], ["printLabel", "Etichetta per esportare il PDF"],
            ["backLabel", "Etichetta per tornare al portfolio"]
          ])),
        card("Documento", mdFile, editor, controls)
      );
    }

    const pages = { profile, sections: pageSections, projects: projectsPage, contact, cv: cvPage };

    function draw() {
      panel.replaceChildren(node("h2", "", tabNames[currentTab]));
      pages[currentTab]();
      for (const tab of tabs.querySelectorAll("button")) {
        if (tab.dataset.tab === currentTab) tab.setAttribute("aria-current", "page");
        else tab.removeAttribute("aria-current");
      }
    }

    function preview(hash = "#inizio") {
      saveDraft();
      activeDraft = structuredClone(state);
      lastHomeConfig = null;
      navigate(hash);
    }

    function download(name, value, type) {
      const url = URL.createObjectURL(new Blob([value], { type }));
      const link = node("a");
      link.href = url;
      link.download = name;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30_000);
    }

    function downloadCv() {
      const source = state.cvMarkdown.trim();
      if (!source) {
        announce("Scrivi il CV prima di scaricare il Markdown.", true);
        return;
      }
      download("cv.md", source + "\n", "text/markdown;charset=utf-8");
      announce("CV in Markdown scaricato.");
    }

    function saveContentFile() {
      const { config } = state;
      if (!config.hero.name.trim() || !config.site.title.trim()) {
        announce("Il nome in copertina e il titolo del sito sono obbligatori.", true);
        return;
      }
      if (config.projects.some((project) => !project.title.trim()) || config.categories.some((category) => !category.label.trim())) {
        announce("Completa o rimuovi progetti e categorie senza nome.", true);
        return;
      }
      const links = [
        ...config.contacts, ...config.sections.interests.links,
        ...config.sections.path.entries.flatMap((entry) => entry.links),
        ...config.projects.flatMap((project) => project.links)
      ];
      if (links.some((link) => !link.label.trim() || !contentUrl(link.url, "link", publicRoot))) {
        announce("Completa o rimuovi i collegamenti privi di etichetta o indirizzo valido.", true);
        return;
      }
      const gallery = config.sections.interests.gallery;
      if (Array.isArray(gallery) && gallery.some((photo) => !contentUrl(photo.image.src, "image", publicRoot))) {
        announce("Scegli un’immagine per ogni card della galleria o rimuovi le card vuote.", true);
        return;
      }
      if (config.cv.enabled && !state.cvMarkdown.trim()) {
        announce("Aggiungi il testo del curriculum prima di abilitare la pubblicazione.", true);
        return;
      }

      download("portfolio.json", JSON.stringify(config, null, 2) + "\n", "application/json");
      announce(config.cv.enabled ? "Contenuti scaricati. Scarica anche il CV dalla scheda Curriculum." : "Contenuti scaricati.");
    }

    function importConfig(input) {
      const fresh = structuredClone(publishedConfig);
      if (input.version === 2) {
        const { site, hero, sections, sectionOrder, contacts, categories, projects, cv } = input;
        if (!site || !hero?.image || !Array.isArray(sections?.path?.entries) || !sections.interests?.image || !Array.isArray(sections.interests.links) || !sections.projects || !sections.contact
            || !cv || ![sectionOrder, contacts, categories, projects].every(Array.isArray)
            || !sections.path.entries.every((entry) => Array.isArray(entry?.links))
            || !contacts.every((link) => typeof link?.label === "string" && typeof link.url === "string")
            || !categories.every((category) => typeof category?.label === "string" && typeof category.id === "string")
            || !projects.every((project) => project?.image && [project.categories, project.technologies, project.links].every(Array.isArray))) {
          throw new Error("La configurazione non contiene tutti i campi dell’editor.");
        }
        const { gallery } = sections.interests;
        if (gallery != null && (!Array.isArray(gallery) || !gallery.every((photo) => typeof photo?.image?.src === "string"))) {
          throw new Error("La galleria deve contenere card con un indirizzo immagine.");
        }
        input.sectionOrder = [...new Set([...sectionOrder.filter((key) => Object.hasOwn(sectionNames, key)), ...Object.keys(sectionNames)])];
        return input;
      }
      if (input.sections && input.categories && Array.isArray(input.projects) && Array.isArray(input.contacts)) {
        fresh.contacts = input.contacts;
        fresh.categories = Object.entries(input.categories).map(([id, label]) => ({ id, label }));
        fresh.projects = input.projects.map((project) => ({ ...project, image: { src: "", alt: "" } }));
        for (const key of ["projects", "interests", "contact"]) {
          fresh.sections[key].enabled = input.sections[key] !== false;
        }
        return fresh;
      }
      throw new Error("Scegli un file portfolio.json creato per GC Portfolio.");
    }

    function initialize() {
      state.config = structuredClone(publishedConfig);
      state.cvMarkdown = publishedCv;
      try {
        const saved = JSON.parse(localStorage.getItem(previewKey));
        if (saved) {
          state.config = importConfig(saved.config);
          if (typeof saved.cvMarkdown === "string") state.cvMarkdown = saved.cvMarkdown;
        }
      } catch {
        // The editor can work in memory when the iframe cannot access browser storage.
      }
      draw();
      panel.hidden = false;
      tabs.hidden = false;
      get("editor-actions").hidden = false;
      announce("Usa l’anteprima per verificare la bozza. Scarica i contenuti per conservarla.");
    }

    tabs.addEventListener("click", (event) => {
      const selected = event.target.closest("button");
      if (!selected) return;
      currentTab = selected.dataset.tab;
      draw();
    });

    get("import-json").addEventListener("click", () => get("json-file").click());
    get("json-file").addEventListener("change", async (event) => {
      try {
        const file = event.target.files[0];
        if (!file) return;
        state.config = importConfig(JSON.parse(await file.text()));
        draw();
        saveDraft("Contenuti importati nella bozza.");
      } catch (error) {
        announce(`Importazione non riuscita. ${error.message}`, true);
      } finally {
        event.target.value = "";
      }
    });
    get("preview-site").addEventListener("click", () => preview());
    get("download-json").addEventListener("click", saveContentFile);
    return { initialize };
  })();

  initializeLiveCodes();

  function loadEmbeddedImages() {
    const embeddedImages = {
      portrait: [
        "data:image/webp;base64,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"
      ].join(""),
      prs: [
        "data:image/webp;base64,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"
      ].join("")
    };
    return embeddedImages;
  }

  function loadMarkdownParser() {
    /**
     * marked v17.0.5 - a markdown parser
     * Copyright (c) 2018-2026, MarkedJS. (MIT License)
     * Copyright (c) 2011-2018, Christopher Jeffrey. (MIT License)
     * https://github.com/markedjs/marked
     */

    /**
     * DO NOT EDIT THIS FILE
     * The code in this file is generated from files in ./src/
     */

    function M(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var T=M();function G(u){T=u}var _={exec:()=>null};function k(u,e=""){let t=typeof u=="string"?u:u.source,n={replace:(r,i)=>{let s=typeof i=="string"?i:i.source;return s=s.replace(m.caret,"$1"),t=t.replace(r,s),n},getRegex:()=>new RegExp(t,e)};return n}var be=(()=>{try{return!!new RegExp("(?<=1)(?<!1)")}catch{return!1}})(),m={codeRemoveIndent:/^(?: {1,4}| {0,3}\t)/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] +\S/,listReplaceTask:/^\[[ xX]\] +/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:u=>new RegExp(`^( {0,3}${u})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:u=>new RegExp(`^ {0,${Math.min(3,u-1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),hrRegex:u=>new RegExp(`^ {0,${Math.min(3,u-1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),fencesBeginRegex:u=>new RegExp(`^ {0,${Math.min(3,u-1)}}(?:\`\`\`|~~~)`),headingBeginRegex:u=>new RegExp(`^ {0,${Math.min(3,u-1)}}#`),htmlBeginRegex:u=>new RegExp(`^ {0,${Math.min(3,u-1)}}<(?:[a-z].*>|!--)`,"i"),blockquoteBeginRegex:u=>new RegExp(`^ {0,${Math.min(3,u-1)}}>`)},Re=/^(?:[ \t]*(?:\n|$))+/,Te=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,Oe=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,C=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,we=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,Q=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,se=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,ie=k(se).replace(/bull/g,Q).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,"").getRegex(),ye=k(se).replace(/bull/g,Q).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),j=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,Pe=/^[^\n]+/,F=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/,Se=k(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",F).replace("title",/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),$e=k(/^(bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g,Q).getRegex(),v="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",U=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,_e=k("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",U).replace("tag",v).replace("attribute",/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),oe=k(j).replace("hr",C).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",v).getRegex(),Le=k(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph",oe).getRegex(),K={blockquote:Le,code:Te,def:Se,fences:Oe,heading:we,hr:C,html:_e,lheading:ie,list:$e,newline:Re,paragraph:oe,table:_,text:Pe},ne=k("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",C).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",v).getRegex(),Me={...K,lheading:ye,table:ne,paragraph:k(j).replace("hr",C).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",ne).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",v).getRegex()},ze={...K,html:k(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment",U).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:_,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:k(j).replace("hr",C).replace("heading",` *#{1,6} *[^
    ]`).replace("lheading",ie).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").getRegex()},Ee=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,Ie=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,ae=/^( {2,}|\\)\n(?!\s*$)/,Ae=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,z=/[\p{P}\p{S}]/u,H=/[\s\p{P}\p{S}]/u,W=/[^\s\p{P}\p{S}]/u,Ce=k(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,H).getRegex(),le=/(?!~)[\p{P}\p{S}]/u,Be=/(?!~)[\s\p{P}\p{S}]/u,De=/(?:[^\s\p{P}\p{S}]|~)/u,qe=k(/link|precode-code|html/,"g").replace("link",/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-",be?"(?<!`)()":"(^^|[^`])").replace("code",/(?<b>`+)[^`]+\k<b>(?!`)/).replace("html",/<(?! )[^<>]*?>/).getRegex(),ue=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,ve=k(ue,"u").replace(/punct/g,z).getRegex(),He=k(ue,"u").replace(/punct/g,le).getRegex(),pe="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",Ze=k(pe,"gu").replace(/notPunctSpace/g,W).replace(/punctSpace/g,H).replace(/punct/g,z).getRegex(),Ge=k(pe,"gu").replace(/notPunctSpace/g,De).replace(/punctSpace/g,Be).replace(/punct/g,le).getRegex(),Ne=k("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,W).replace(/punctSpace/g,H).replace(/punct/g,z).getRegex(),Qe=k(/^~~?(?:((?!~)punct)|[^\s~])/,"u").replace(/punct/g,z).getRegex(),je="^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)",Fe=k(je,"gu").replace(/notPunctSpace/g,W).replace(/punctSpace/g,H).replace(/punct/g,z).getRegex(),Ue=k(/\\(punct)/,"gu").replace(/punct/g,z).getRegex(),Ke=k(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),We=k(U).replace("(?:-->|$)","-->").getRegex(),Xe=k("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",We).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),q=/(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/,Je=k(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?\s*\)/).replace("label",q).replace("href",/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title",/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),ce=k(/^!?\[(label)\]\[(ref)\]/).replace("label",q).replace("ref",F).getRegex(),he=k(/^!?\[(ref)\](?:\[\])?/).replace("ref",F).getRegex(),Ve=k("reflink|nolink(?!\\()","g").replace("reflink",ce).replace("nolink",he).getRegex(),re=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,X={_backpedal:_,anyPunctuation:Ue,autolink:Ke,blockSkip:qe,br:ae,code:Ie,del:_,delLDelim:_,delRDelim:_,emStrongLDelim:ve,emStrongRDelimAst:Ze,emStrongRDelimUnd:Ne,escape:Ee,link:Je,nolink:he,punctuation:Ce,reflink:ce,reflinkSearch:Ve,tag:Xe,text:Ae,url:_},Ye={...X,link:k(/^!?\[(label)\]\((.*?)\)/).replace("label",q).getRegex(),reflink:k(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",q).getRegex()},N={...X,emStrongRDelimAst:Ge,emStrongLDelim:He,delLDelim:Qe,delRDelim:Fe,url:k(/^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("protocol",re).replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:k(/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/).replace("protocol",re).getRegex()},et={...N,br:k(ae).replace("{2,}","*").getRegex(),text:k(N.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},B={normal:K,gfm:Me,pedantic:ze},E={normal:X,gfm:N,breaks:et,pedantic:Ye};var tt={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},ke=u=>tt[u];function O(u,e){if(e){if(m.escapeTest.test(u))return u.replace(m.escapeReplace,ke)}else if(m.escapeTestNoEncode.test(u))return u.replace(m.escapeReplaceNoEncode,ke);return u}function J(u){try{u=encodeURI(u).replace(m.percentDecode,"%")}catch{return null}return u}function V(u,e){let t=u.replace(m.findPipe,(i,s,a)=>{let o=!1,l=s;for(;--l>=0&&a[l]==="\\";)o=!o;return o?"|":" |"}),n=t.split(m.splitPipe),r=0;if(n[0].trim()||n.shift(),n.length>0&&!n.at(-1)?.trim()&&n.pop(),e)if(n.length>e)n.splice(e);else for(;n.length<e;)n.push("");for(;r<n.length;r++)n[r]=n[r].trim().replace(m.slashPipe,"|");return n}function I(u,e,t){let n=u.length;if(n===0)return"";let r=0;for(;r<n;){let i=u.charAt(n-r-1);if(i===e&&!t)r++;else if(i!==e&&t)r++;else break}return u.slice(0,n-r)}function de(u,e){if(u.indexOf(e[1])===-1)return-1;let t=0;for(let n=0;n<u.length;n++)if(u[n]==="\\")n++;else if(u[n]===e[0])t++;else if(u[n]===e[1]&&(t--,t<0))return n;return t>0?-2:-1}function ge(u,e=0){let t=e,n="";for(let r of u)if(r==="	"){let i=4-t%4;n+=" ".repeat(i),t+=i}else n+=r,t++;return n}function fe(u,e,t,n,r){let i=e.href,s=e.title||null,a=u[1].replace(r.other.outputLinkReplace,"$1");n.state.inLink=!0;let o={type:u[0].charAt(0)==="!"?"image":"link",raw:t,href:i,title:s,text:a,tokens:n.inlineTokens(a)};return n.state.inLink=!1,o}function nt(u,e,t){let n=u.match(t.other.indentCodeCompensation);if(n===null)return e;let r=n[1];return e.split(`
    `).map(i=>{let s=i.match(t.other.beginningSpace);if(s===null)return i;let[a]=s;return a.length>=r.length?i.slice(r.length):i}).join(`
    `)}var w=class{options;rules;lexer;constructor(e){this.options=e||T}space(e){let t=this.rules.block.newline.exec(e);if(t&&t[0].length>0)return{type:"space",raw:t[0]}}code(e){let t=this.rules.block.code.exec(e);if(t){let n=t[0].replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:t[0],codeBlockStyle:"indented",text:this.options.pedantic?n:I(n,`
    `)}}}fences(e){let t=this.rules.block.fences.exec(e);if(t){let n=t[0],r=nt(n,t[3]||"",this.rules);return{type:"code",raw:n,lang:t[2]?t[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):t[2],text:r}}}heading(e){let t=this.rules.block.heading.exec(e);if(t){let n=t[2].trim();if(this.rules.other.endingHash.test(n)){let r=I(n,"#");(this.options.pedantic||!r||this.rules.other.endingSpaceChar.test(r))&&(n=r.trim())}return{type:"heading",raw:t[0],depth:t[1].length,text:n,tokens:this.lexer.inline(n)}}}hr(e){let t=this.rules.block.hr.exec(e);if(t)return{type:"hr",raw:I(t[0],`
    `)}}blockquote(e){let t=this.rules.block.blockquote.exec(e);if(t){let n=I(t[0],`
    `).split(`
    `),r="",i="",s=[];for(;n.length>0;){let a=!1,o=[],l;for(l=0;l<n.length;l++)if(this.rules.other.blockquoteStart.test(n[l]))o.push(n[l]),a=!0;else if(!a)o.push(n[l]);else break;n=n.slice(l);let p=o.join(`
    `),c=p.replace(this.rules.other.blockquoteSetextReplace,`
        $1`).replace(this.rules.other.blockquoteSetextReplace2,"");r=r?`${r}
    ${p}`:p,i=i?`${i}
    ${c}`:c;let d=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(c,s,!0),this.lexer.state.top=d,n.length===0)break;let h=s.at(-1);if(h?.type==="code")break;if(h?.type==="blockquote"){let R=h,f=R.raw+`
    `+n.join(`
    `),S=this.blockquote(f);s[s.length-1]=S,r=r.substring(0,r.length-R.raw.length)+S.raw,i=i.substring(0,i.length-R.text.length)+S.text;break}else if(h?.type==="list"){let R=h,f=R.raw+`
    `+n.join(`
    `),S=this.list(f);s[s.length-1]=S,r=r.substring(0,r.length-h.raw.length)+S.raw,i=i.substring(0,i.length-R.raw.length)+S.raw,n=f.substring(s.at(-1).raw.length).split(`
    `);continue}}return{type:"blockquote",raw:r,tokens:s,text:i}}}list(e){let t=this.rules.block.list.exec(e);if(t){let n=t[1].trim(),r=n.length>1,i={type:"list",raw:"",ordered:r,start:r?+n.slice(0,-1):"",loose:!1,items:[]};n=r?`\\d{1,9}\\${n.slice(-1)}`:`\\${n}`,this.options.pedantic&&(n=r?n:"[*+-]");let s=this.rules.other.listItemRegex(n),a=!1;for(;e;){let l=!1,p="",c="";if(!(t=s.exec(e))||this.rules.block.hr.test(e))break;p=t[0],e=e.substring(p.length);let d=ge(t[2].split(`
    `,1)[0],t[1].length),h=e.split(`
    `,1)[0],R=!d.trim(),f=0;if(this.options.pedantic?(f=2,c=d.trimStart()):R?f=t[1].length+1:(f=d.search(this.rules.other.nonSpaceChar),f=f>4?1:f,c=d.slice(f),f+=t[1].length),R&&this.rules.other.blankLine.test(h)&&(p+=h+`
    `,e=e.substring(h.length+1),l=!0),!l){let S=this.rules.other.nextBulletRegex(f),Y=this.rules.other.hrRegex(f),ee=this.rules.other.fencesBeginRegex(f),te=this.rules.other.headingBeginRegex(f),me=this.rules.other.htmlBeginRegex(f),xe=this.rules.other.blockquoteBeginRegex(f);for(;e;){let Z=e.split(`
    `,1)[0],A;if(h=Z,this.options.pedantic?(h=h.replace(this.rules.other.listReplaceNesting,"  "),A=h):A=h.replace(this.rules.other.tabCharGlobal,"    "),ee.test(h)||te.test(h)||me.test(h)||xe.test(h)||S.test(h)||Y.test(h))break;if(A.search(this.rules.other.nonSpaceChar)>=f||!h.trim())c+=`
    `+A.slice(f);else{if(R||d.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||ee.test(d)||te.test(d)||Y.test(d))break;c+=`
    `+h}R=!h.trim(),p+=Z+`
    `,e=e.substring(Z.length+1),d=A.slice(f)}}i.loose||(a?i.loose=!0:this.rules.other.doubleBlankLine.test(p)&&(a=!0)),i.items.push({type:"list_item",raw:p,task:!!this.options.gfm&&this.rules.other.listIsTask.test(c),loose:!1,text:c,tokens:[]}),i.raw+=p}let o=i.items.at(-1);if(o)o.raw=o.raw.trimEnd(),o.text=o.text.trimEnd();else return;i.raw=i.raw.trimEnd();for(let l of i.items){if(this.lexer.state.top=!1,l.tokens=this.lexer.blockTokens(l.text,[]),l.task){if(l.text=l.text.replace(this.rules.other.listReplaceTask,""),l.tokens[0]?.type==="text"||l.tokens[0]?.type==="paragraph"){l.tokens[0].raw=l.tokens[0].raw.replace(this.rules.other.listReplaceTask,""),l.tokens[0].text=l.tokens[0].text.replace(this.rules.other.listReplaceTask,"");for(let c=this.lexer.inlineQueue.length-1;c>=0;c--)if(this.rules.other.listIsTask.test(this.lexer.inlineQueue[c].src)){this.lexer.inlineQueue[c].src=this.lexer.inlineQueue[c].src.replace(this.rules.other.listReplaceTask,"");break}}let p=this.rules.other.listTaskCheckbox.exec(l.raw);if(p){let c={type:"checkbox",raw:p[0]+" ",checked:p[0]!=="[ ]"};l.checked=c.checked,i.loose?l.tokens[0]&&["paragraph","text"].includes(l.tokens[0].type)&&"tokens"in l.tokens[0]&&l.tokens[0].tokens?(l.tokens[0].raw=c.raw+l.tokens[0].raw,l.tokens[0].text=c.raw+l.tokens[0].text,l.tokens[0].tokens.unshift(c)):l.tokens.unshift({type:"paragraph",raw:c.raw,text:c.raw,tokens:[c]}):l.tokens.unshift(c)}}if(!i.loose){let p=l.tokens.filter(d=>d.type==="space"),c=p.length>0&&p.some(d=>this.rules.other.anyLine.test(d.raw));i.loose=c}}if(i.loose)for(let l of i.items){l.loose=!0;for(let p of l.tokens)p.type==="text"&&(p.type="paragraph")}return i}}html(e){let t=this.rules.block.html.exec(e);if(t)return{type:"html",block:!0,raw:t[0],pre:t[1]==="pre"||t[1]==="script"||t[1]==="style",text:t[0]}}def(e){let t=this.rules.block.def.exec(e);if(t){let n=t[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal," "),r=t[2]?t[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",i=t[3]?t[3].substring(1,t[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):t[3];return{type:"def",tag:n,raw:t[0],href:r,title:i}}}table(e){let t=this.rules.block.table.exec(e);if(!t||!this.rules.other.tableDelimiter.test(t[2]))return;let n=V(t[1]),r=t[2].replace(this.rules.other.tableAlignChars,"").split("|"),i=t[3]?.trim()?t[3].replace(this.rules.other.tableRowBlankLine,"").split(`
    `):[],s={type:"table",raw:t[0],header:[],align:[],rows:[]};if(n.length===r.length){for(let a of r)this.rules.other.tableAlignRight.test(a)?s.align.push("right"):this.rules.other.tableAlignCenter.test(a)?s.align.push("center"):this.rules.other.tableAlignLeft.test(a)?s.align.push("left"):s.align.push(null);for(let a=0;a<n.length;a++)s.header.push({text:n[a],tokens:this.lexer.inline(n[a]),header:!0,align:s.align[a]});for(let a of i)s.rows.push(V(a,s.header.length).map((o,l)=>({text:o,tokens:this.lexer.inline(o),header:!1,align:s.align[l]})));return s}}lheading(e){let t=this.rules.block.lheading.exec(e);if(t){let n=t[1].trim();return{type:"heading",raw:t[0],depth:t[2].charAt(0)==="="?1:2,text:n,tokens:this.lexer.inline(n)}}}paragraph(e){let t=this.rules.block.paragraph.exec(e);if(t){let n=t[1].charAt(t[1].length-1)===`
    `?t[1].slice(0,-1):t[1];return{type:"paragraph",raw:t[0],text:n,tokens:this.lexer.inline(n)}}}text(e){let t=this.rules.block.text.exec(e);if(t)return{type:"text",raw:t[0],text:t[0],tokens:this.lexer.inline(t[0])}}escape(e){let t=this.rules.inline.escape.exec(e);if(t)return{type:"escape",raw:t[0],text:t[1]}}tag(e){let t=this.rules.inline.tag.exec(e);if(t)return!this.lexer.state.inLink&&this.rules.other.startATag.test(t[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(t[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(t[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(t[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:t[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:t[0]}}link(e){let t=this.rules.inline.link.exec(e);if(t){let n=t[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(n)){if(!this.rules.other.endAngleBracket.test(n))return;let s=I(n.slice(0,-1),"\\");if((n.length-s.length)%2===0)return}else{let s=de(t[2],"()");if(s===-2)return;if(s>-1){let o=(t[0].indexOf("!")===0?5:4)+t[1].length+s;t[2]=t[2].substring(0,s),t[0]=t[0].substring(0,o).trim(),t[3]=""}}let r=t[2],i="";if(this.options.pedantic){let s=this.rules.other.pedanticHrefTitle.exec(r);s&&(r=s[1],i=s[3])}else i=t[3]?t[3].slice(1,-1):"";return r=r.trim(),this.rules.other.startAngleBracket.test(r)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(n)?r=r.slice(1):r=r.slice(1,-1)),fe(t,{href:r&&r.replace(this.rules.inline.anyPunctuation,"$1"),title:i&&i.replace(this.rules.inline.anyPunctuation,"$1")},t[0],this.lexer,this.rules)}}reflink(e,t){let n;if((n=this.rules.inline.reflink.exec(e))||(n=this.rules.inline.nolink.exec(e))){let r=(n[2]||n[1]).replace(this.rules.other.multipleSpaceGlobal," "),i=t[r.toLowerCase()];if(!i){let s=n[0].charAt(0);return{type:"text",raw:s,text:s}}return fe(n,i,n[0],this.lexer,this.rules)}}emStrong(e,t,n=""){let r=this.rules.inline.emStrongLDelim.exec(e);if(!r||!r[1]&&!r[2]&&!r[3]&&!r[4]||r[4]&&n.match(this.rules.other.unicodeAlphaNumeric))return;if(!(r[1]||r[3]||"")||!n||this.rules.inline.punctuation.exec(n)){let s=[...r[0]].length-1,a,o,l=s,p=0,c=r[0][0]==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(c.lastIndex=0,t=t.slice(-1*e.length+s);(r=c.exec(t))!=null;){if(a=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!a)continue;if(o=[...a].length,r[3]||r[4]){l+=o;continue}else if((r[5]||r[6])&&s%3&&!((s+o)%3)){p+=o;continue}if(l-=o,l>0)continue;o=Math.min(o,o+l+p);let d=[...r[0]][0].length,h=e.slice(0,s+r.index+d+o);if(Math.min(s,o)%2){let f=h.slice(1,-1);return{type:"em",raw:h,text:f,tokens:this.lexer.inlineTokens(f)}}let R=h.slice(2,-2);return{type:"strong",raw:h,text:R,tokens:this.lexer.inlineTokens(R)}}}}codespan(e){let t=this.rules.inline.code.exec(e);if(t){let n=t[2].replace(this.rules.other.newLineCharGlobal," "),r=this.rules.other.nonSpaceChar.test(n),i=this.rules.other.startingSpaceChar.test(n)&&this.rules.other.endingSpaceChar.test(n);return r&&i&&(n=n.substring(1,n.length-1)),{type:"codespan",raw:t[0],text:n}}}br(e){let t=this.rules.inline.br.exec(e);if(t)return{type:"br",raw:t[0]}}del(e,t,n=""){let r=this.rules.inline.delLDelim.exec(e);if(!r)return;if(!(r[1]||"")||!n||this.rules.inline.punctuation.exec(n)){let s=[...r[0]].length-1,a,o,l=s,p=this.rules.inline.delRDelim;for(p.lastIndex=0,t=t.slice(-1*e.length+s);(r=p.exec(t))!=null;){if(a=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!a||(o=[...a].length,o!==s))continue;if(r[3]||r[4]){l+=o;continue}if(l-=o,l>0)continue;o=Math.min(o,o+l);let c=[...r[0]][0].length,d=e.slice(0,s+r.index+c+o),h=d.slice(s,-s);return{type:"del",raw:d,text:h,tokens:this.lexer.inlineTokens(h)}}}}autolink(e){let t=this.rules.inline.autolink.exec(e);if(t){let n,r;return t[2]==="@"?(n=t[1],r="mailto:"+n):(n=t[1],r=n),{type:"link",raw:t[0],text:n,href:r,tokens:[{type:"text",raw:n,text:n}]}}}url(e){let t;if(t=this.rules.inline.url.exec(e)){let n,r;if(t[2]==="@")n=t[0],r="mailto:"+n;else{let i;do i=t[0],t[0]=this.rules.inline._backpedal.exec(t[0])?.[0]??"";while(i!==t[0]);n=t[0],t[1]==="www."?r="http://"+t[0]:r=t[0]}return{type:"link",raw:t[0],text:n,href:r,tokens:[{type:"text",raw:n,text:n}]}}}inlineText(e){let t=this.rules.inline.text.exec(e);if(t){let n=this.lexer.state.inRawBlock;return{type:"text",raw:t[0],text:t[0],escaped:n}}}};var x=class u{tokens;options;state;inlineQueue;tokenizer;constructor(e){this.tokens=[],this.tokens.links=Object.create(null),this.options=e||T,this.options.tokenizer=this.options.tokenizer||new w,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,top:!0};let t={other:m,block:B.normal,inline:E.normal};this.options.pedantic?(t.block=B.pedantic,t.inline=E.pedantic):this.options.gfm&&(t.block=B.gfm,this.options.breaks?t.inline=E.breaks:t.inline=E.gfm),this.tokenizer.rules=t}static get rules(){return{block:B,inline:E}}static lex(e,t){return new u(t).lex(e)}static lexInline(e,t){return new u(t).inlineTokens(e)}lex(e){e=e.replace(m.carriageReturn,`
    `),this.blockTokens(e,this.tokens);for(let t=0;t<this.inlineQueue.length;t++){let n=this.inlineQueue[t];this.inlineTokens(n.src,n.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,t=[],n=!1){for(this.tokenizer.lexer=this,this.options.pedantic&&(e=e.replace(m.tabCharGlobal,"    ").replace(m.spaceLine,""));e;){let r;if(this.options.extensions?.block?.some(s=>(r=s.call({lexer:this},e,t))?(e=e.substring(r.raw.length),t.push(r),!0):!1))continue;if(r=this.tokenizer.space(e)){e=e.substring(r.raw.length);let s=t.at(-1);r.raw.length===1&&s!==void 0?s.raw+=`
    `:t.push(r);continue}if(r=this.tokenizer.code(e)){e=e.substring(r.raw.length);let s=t.at(-1);s?.type==="paragraph"||s?.type==="text"?(s.raw+=(s.raw.endsWith(`
    `)?"":`
    `)+r.raw,s.text+=`
    `+r.text,this.inlineQueue.at(-1).src=s.text):t.push(r);continue}if(r=this.tokenizer.fences(e)){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.heading(e)){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.hr(e)){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.blockquote(e)){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.list(e)){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.html(e)){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.def(e)){e=e.substring(r.raw.length);let s=t.at(-1);s?.type==="paragraph"||s?.type==="text"?(s.raw+=(s.raw.endsWith(`
    `)?"":`
    `)+r.raw,s.text+=`
    `+r.raw,this.inlineQueue.at(-1).src=s.text):this.tokens.links[r.tag]||(this.tokens.links[r.tag]={href:r.href,title:r.title},t.push(r));continue}if(r=this.tokenizer.table(e)){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.lheading(e)){e=e.substring(r.raw.length),t.push(r);continue}let i=e;if(this.options.extensions?.startBlock){let s=1/0,a=e.slice(1),o;this.options.extensions.startBlock.forEach(l=>{o=l.call({lexer:this},a),typeof o=="number"&&o>=0&&(s=Math.min(s,o))}),s<1/0&&s>=0&&(i=e.substring(0,s+1))}if(this.state.top&&(r=this.tokenizer.paragraph(i))){let s=t.at(-1);n&&s?.type==="paragraph"?(s.raw+=(s.raw.endsWith(`
    `)?"":`
    `)+r.raw,s.text+=`
    `+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=s.text):t.push(r),n=i.length!==e.length,e=e.substring(r.raw.length);continue}if(r=this.tokenizer.text(e)){e=e.substring(r.raw.length);let s=t.at(-1);s?.type==="text"?(s.raw+=(s.raw.endsWith(`
    `)?"":`
    `)+r.raw,s.text+=`
    `+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=s.text):t.push(r);continue}if(e){let s="Infinite loop on byte: "+e.charCodeAt(0);if(this.options.silent){console.error(s);break}else throw new Error(s)}}return this.state.top=!0,t}inline(e,t=[]){return this.inlineQueue.push({src:e,tokens:t}),t}inlineTokens(e,t=[]){this.tokenizer.lexer=this;let n=e,r=null;if(this.tokens.links){let o=Object.keys(this.tokens.links);if(o.length>0)for(;(r=this.tokenizer.rules.inline.reflinkSearch.exec(n))!=null;)o.includes(r[0].slice(r[0].lastIndexOf("[")+1,-1))&&(n=n.slice(0,r.index)+"["+"a".repeat(r[0].length-2)+"]"+n.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex))}for(;(r=this.tokenizer.rules.inline.anyPunctuation.exec(n))!=null;)n=n.slice(0,r.index)+"++"+n.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);let i;for(;(r=this.tokenizer.rules.inline.blockSkip.exec(n))!=null;)i=r[2]?r[2].length:0,n=n.slice(0,r.index+i)+"["+"a".repeat(r[0].length-i-2)+"]"+n.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);n=this.options.hooks?.emStrongMask?.call({lexer:this},n)??n;let s=!1,a="";for(;e;){s||(a=""),s=!1;let o;if(this.options.extensions?.inline?.some(p=>(o=p.call({lexer:this},e,t))?(e=e.substring(o.raw.length),t.push(o),!0):!1))continue;if(o=this.tokenizer.escape(e)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.tag(e)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.link(e)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(o.raw.length);let p=t.at(-1);o.type==="text"&&p?.type==="text"?(p.raw+=o.raw,p.text+=o.text):t.push(o);continue}if(o=this.tokenizer.emStrong(e,n,a)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.codespan(e)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.br(e)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.del(e,n,a)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.autolink(e)){e=e.substring(o.raw.length),t.push(o);continue}if(!this.state.inLink&&(o=this.tokenizer.url(e))){e=e.substring(o.raw.length),t.push(o);continue}let l=e;if(this.options.extensions?.startInline){let p=1/0,c=e.slice(1),d;this.options.extensions.startInline.forEach(h=>{d=h.call({lexer:this},c),typeof d=="number"&&d>=0&&(p=Math.min(p,d))}),p<1/0&&p>=0&&(l=e.substring(0,p+1))}if(o=this.tokenizer.inlineText(l)){e=e.substring(o.raw.length),o.raw.slice(-1)!=="_"&&(a=o.raw.slice(-1)),s=!0;let p=t.at(-1);p?.type==="text"?(p.raw+=o.raw,p.text+=o.text):t.push(o);continue}if(e){let p="Infinite loop on byte: "+e.charCodeAt(0);if(this.options.silent){console.error(p);break}else throw new Error(p)}}return t}};var y=class{options;parser;constructor(e){this.options=e||T}space(e){return""}code({text:e,lang:t,escaped:n}){let r=(t||"").match(m.notSpaceStart)?.[0],i=e.replace(m.endingNewline,"")+`
    `;return r?'<pre><code class="language-'+O(r)+'">'+(n?i:O(i,!0))+`</code></pre>
    `:"<pre><code>"+(n?i:O(i,!0))+`</code></pre>
    `}blockquote({tokens:e}){return`<blockquote>
    ${this.parser.parse(e)}</blockquote>
    `}html({text:e}){return e}def(e){return""}heading({tokens:e,depth:t}){return`<h${t}>${this.parser.parseInline(e)}</h${t}>
    `}hr(e){return`<hr>
    `}list(e){let t=e.ordered,n=e.start,r="";for(let a=0;a<e.items.length;a++){let o=e.items[a];r+=this.listitem(o)}let i=t?"ol":"ul",s=t&&n!==1?' start="'+n+'"':"";return"<"+i+s+`>
    `+r+"</"+i+`>
    `}listitem(e){return`<li>${this.parser.parse(e.tokens)}</li>
    `}checkbox({checked:e}){return"<input "+(e?'checked="" ':"")+'disabled="" type="checkbox"> '}paragraph({tokens:e}){return`<p>${this.parser.parseInline(e)}</p>
    `}table(e){let t="",n="";for(let i=0;i<e.header.length;i++)n+=this.tablecell(e.header[i]);t+=this.tablerow({text:n});let r="";for(let i=0;i<e.rows.length;i++){let s=e.rows[i];n="";for(let a=0;a<s.length;a++)n+=this.tablecell(s[a]);r+=this.tablerow({text:n})}return r&&(r=`<tbody>${r}</tbody>`),`<table>
    <thead>
    `+t+`</thead>
    `+r+`</table>
    `}tablerow({text:e}){return`<tr>
    ${e}</tr>
    `}tablecell(e){let t=this.parser.parseInline(e.tokens),n=e.header?"th":"td";return(e.align?`<${n} align="${e.align}">`:`<${n}>`)+t+`</${n}>
    `}strong({tokens:e}){return`<strong>${this.parser.parseInline(e)}</strong>`}em({tokens:e}){return`<em>${this.parser.parseInline(e)}</em>`}codespan({text:e}){return`<code>${O(e,!0)}</code>`}br(e){return"<br>"}del({tokens:e}){return`<del>${this.parser.parseInline(e)}</del>`}link({href:e,title:t,tokens:n}){let r=this.parser.parseInline(n),i=J(e);if(i===null)return r;e=i;let s='<a href="'+e+'"';return t&&(s+=' title="'+O(t)+'"'),s+=">"+r+"</a>",s}image({href:e,title:t,text:n,tokens:r}){r&&(n=this.parser.parseInline(r,this.parser.textRenderer));let i=J(e);if(i===null)return O(n);e=i;let s=`<img src="${e}" alt="${O(n)}"`;return t&&(s+=` title="${O(t)}"`),s+=">",s}text(e){return"tokens"in e&&e.tokens?this.parser.parseInline(e.tokens):"escaped"in e&&e.escaped?e.text:O(e.text)}};var $=class{strong({text:e}){return e}em({text:e}){return e}codespan({text:e}){return e}del({text:e}){return e}html({text:e}){return e}text({text:e}){return e}link({text:e}){return""+e}image({text:e}){return""+e}br(){return""}checkbox({raw:e}){return e}};var b=class u{options;renderer;textRenderer;constructor(e){this.options=e||T,this.options.renderer=this.options.renderer||new y,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new $}static parse(e,t){return new u(t).parse(e)}static parseInline(e,t){return new u(t).parseInline(e)}parse(e){this.renderer.parser=this;let t="";for(let n=0;n<e.length;n++){let r=e[n];if(this.options.extensions?.renderers?.[r.type]){let s=r,a=this.options.extensions.renderers[s.type].call({parser:this},s);if(a!==!1||!["space","hr","heading","code","table","blockquote","list","html","def","paragraph","text"].includes(s.type)){t+=a||"";continue}}let i=r;switch(i.type){case"space":{t+=this.renderer.space(i);break}case"hr":{t+=this.renderer.hr(i);break}case"heading":{t+=this.renderer.heading(i);break}case"code":{t+=this.renderer.code(i);break}case"table":{t+=this.renderer.table(i);break}case"blockquote":{t+=this.renderer.blockquote(i);break}case"list":{t+=this.renderer.list(i);break}case"checkbox":{t+=this.renderer.checkbox(i);break}case"html":{t+=this.renderer.html(i);break}case"def":{t+=this.renderer.def(i);break}case"paragraph":{t+=this.renderer.paragraph(i);break}case"text":{t+=this.renderer.text(i);break}default:{let s='Token with "'+i.type+'" type was not found.';if(this.options.silent)return console.error(s),"";throw new Error(s)}}}return t}parseInline(e,t=this.renderer){this.renderer.parser=this;let n="";for(let r=0;r<e.length;r++){let i=e[r];if(this.options.extensions?.renderers?.[i.type]){let a=this.options.extensions.renderers[i.type].call({parser:this},i);if(a!==!1||!["escape","html","link","image","strong","em","codespan","br","del","text"].includes(i.type)){n+=a||"";continue}}let s=i;switch(s.type){case"escape":{n+=t.text(s);break}case"html":{n+=t.html(s);break}case"link":{n+=t.link(s);break}case"image":{n+=t.image(s);break}case"checkbox":{n+=t.checkbox(s);break}case"strong":{n+=t.strong(s);break}case"em":{n+=t.em(s);break}case"codespan":{n+=t.codespan(s);break}case"br":{n+=t.br(s);break}case"del":{n+=t.del(s);break}case"text":{n+=t.text(s);break}default:{let a='Token with "'+s.type+'" type was not found.';if(this.options.silent)return console.error(a),"";throw new Error(a)}}}return n}};var P=class{options;block;constructor(e){this.options=e||T}static passThroughHooks=new Set(["preprocess","postprocess","processAllTokens","emStrongMask"]);static passThroughHooksRespectAsync=new Set(["preprocess","postprocess","processAllTokens"]);preprocess(e){return e}postprocess(e){return e}processAllTokens(e){return e}emStrongMask(e){return e}provideLexer(){return this.block?x.lex:x.lexInline}provideParser(){return this.block?b.parse:b.parseInline}};var D=class{defaults=M();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=b;Renderer=y;TextRenderer=$;Lexer=x;Tokenizer=w;Hooks=P;constructor(...e){this.use(...e)}walkTokens(e,t){let n=[];for(let r of e)switch(n=n.concat(t.call(this,r)),r.type){case"table":{let i=r;for(let s of i.header)n=n.concat(this.walkTokens(s.tokens,t));for(let s of i.rows)for(let a of s)n=n.concat(this.walkTokens(a.tokens,t));break}case"list":{let i=r;n=n.concat(this.walkTokens(i.items,t));break}default:{let i=r;this.defaults.extensions?.childTokens?.[i.type]?this.defaults.extensions.childTokens[i.type].forEach(s=>{let a=i[s].flat(1/0);n=n.concat(this.walkTokens(a,t))}):i.tokens&&(n=n.concat(this.walkTokens(i.tokens,t)))}}return n}use(...e){let t=this.defaults.extensions||{renderers:{},childTokens:{}};return e.forEach(n=>{let r={...n};if(r.async=this.defaults.async||r.async||!1,n.extensions&&(n.extensions.forEach(i=>{if(!i.name)throw new Error("extension name required");if("renderer"in i){let s=t.renderers[i.name];s?t.renderers[i.name]=function(...a){let o=i.renderer.apply(this,a);return o===!1&&(o=s.apply(this,a)),o}:t.renderers[i.name]=i.renderer}if("tokenizer"in i){if(!i.level||i.level!=="block"&&i.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");let s=t[i.level];s?s.unshift(i.tokenizer):t[i.level]=[i.tokenizer],i.start&&(i.level==="block"?t.startBlock?t.startBlock.push(i.start):t.startBlock=[i.start]:i.level==="inline"&&(t.startInline?t.startInline.push(i.start):t.startInline=[i.start]))}"childTokens"in i&&i.childTokens&&(t.childTokens[i.name]=i.childTokens)}),r.extensions=t),n.renderer){let i=this.defaults.renderer||new y(this.defaults);for(let s in n.renderer){if(!(s in i))throw new Error(`renderer '${s}' does not exist`);if(["options","parser"].includes(s))continue;let a=s,o=n.renderer[a],l=i[a];i[a]=(...p)=>{let c=o.apply(i,p);return c===!1&&(c=l.apply(i,p)),c||""}}r.renderer=i}if(n.tokenizer){let i=this.defaults.tokenizer||new w(this.defaults);for(let s in n.tokenizer){if(!(s in i))throw new Error(`tokenizer '${s}' does not exist`);if(["options","rules","lexer"].includes(s))continue;let a=s,o=n.tokenizer[a],l=i[a];i[a]=(...p)=>{let c=o.apply(i,p);return c===!1&&(c=l.apply(i,p)),c}}r.tokenizer=i}if(n.hooks){let i=this.defaults.hooks||new P;for(let s in n.hooks){if(!(s in i))throw new Error(`hook '${s}' does not exist`);if(["options","block"].includes(s))continue;let a=s,o=n.hooks[a],l=i[a];P.passThroughHooks.has(s)?i[a]=p=>{if(this.defaults.async&&P.passThroughHooksRespectAsync.has(s))return(async()=>{let d=await o.call(i,p);return l.call(i,d)})();let c=o.call(i,p);return l.call(i,c)}:i[a]=(...p)=>{if(this.defaults.async)return(async()=>{let d=await o.apply(i,p);return d===!1&&(d=await l.apply(i,p)),d})();let c=o.apply(i,p);return c===!1&&(c=l.apply(i,p)),c}}r.hooks=i}if(n.walkTokens){let i=this.defaults.walkTokens,s=n.walkTokens;r.walkTokens=function(a){let o=[];return o.push(s.call(this,a)),i&&(o=o.concat(i.call(this,a))),o}}this.defaults={...this.defaults,...r}}),this}setOptions(e){return this.defaults={...this.defaults,...e},this}lexer(e,t){return x.lex(e,t??this.defaults)}parser(e,t){return b.parse(e,t??this.defaults)}parseMarkdown(e){return(n,r)=>{let i={...r},s={...this.defaults,...i},a=this.onError(!!s.silent,!!s.async);if(this.defaults.async===!0&&i.async===!1)return a(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof n>"u"||n===null)return a(new Error("marked(): input parameter is undefined or null"));if(typeof n!="string")return a(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(n)+", string expected"));if(s.hooks&&(s.hooks.options=s,s.hooks.block=e),s.async)return(async()=>{let o=s.hooks?await s.hooks.preprocess(n):n,p=await(s.hooks?await s.hooks.provideLexer():e?x.lex:x.lexInline)(o,s),c=s.hooks?await s.hooks.processAllTokens(p):p;s.walkTokens&&await Promise.all(this.walkTokens(c,s.walkTokens));let h=await(s.hooks?await s.hooks.provideParser():e?b.parse:b.parseInline)(c,s);return s.hooks?await s.hooks.postprocess(h):h})().catch(a);try{s.hooks&&(n=s.hooks.preprocess(n));let l=(s.hooks?s.hooks.provideLexer():e?x.lex:x.lexInline)(n,s);s.hooks&&(l=s.hooks.processAllTokens(l)),s.walkTokens&&this.walkTokens(l,s.walkTokens);let c=(s.hooks?s.hooks.provideParser():e?b.parse:b.parseInline)(l,s);return s.hooks&&(c=s.hooks.postprocess(c)),c}catch(o){return a(o)}}}onError(e,t){return n=>{if(n.message+=`
    Please report this to https://github.com/markedjs/marked.`,e){let r="<p>An error occurred:</p><pre>"+O(n.message+"",!0)+"</pre>";return t?Promise.resolve(r):r}if(t)return Promise.reject(n);throw n}}};var L=new D;function g(u,e){return L.parse(u,e)}g.options=g.setOptions=function(u){return L.setOptions(u),g.defaults=L.defaults,G(g.defaults),g};g.getDefaults=M;g.defaults=T;g.use=function(...u){return L.use(...u),g.defaults=L.defaults,G(g.defaults),g};g.walkTokens=function(u,e){return L.walkTokens(u,e)};g.parseInline=L.parseInline;g.Parser=b;g.parser=b.parse;g.Renderer=y;g.TextRenderer=$;g.Lexer=x;g.lexer=x.lex;g.Tokenizer=w;g.Hooks=P;g.parse=g;var Qt=g.options,jt=g.setOptions,Ft=g.use,Ut=g.walkTokens,Kt=g.parseInline,Wt=g,Xt=b.parse,Jt=x.lex;return D;
  }

  /*
  # License information

  ## Contribution License Agreement

  If you contribute code to this project, you are implicitly allowing your code
  to be distributed under the MIT license. You are also implicitly verifying that
  all code is your original work. `</legalese>`

  ## Marked

  Copyright (c) 2018+, MarkedJS (https://github.com/markedjs/)
  Copyright (c) 2011-2018, Christopher Jeffrey (https://github.com/chjj/)

  Permission is hereby granted, free of charge, to any person obtaining a copy
  of this software and associated documentation files (the "Software"), to deal
  in the Software without restriction, including without limitation the rights
  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
  copies of the Software, and to permit persons to whom the Software is
  furnished to do so, subject to the following conditions:

  The above copyright notice and this permission notice shall be included in
  all copies or substantial portions of the Software.

  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
  THE SOFTWARE.

  ## Markdown

  Copyright © 2004, John Gruber
  http://daringfireball.net/
  All rights reserved.

  Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

  * Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.
  * Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.
  * Neither the name “Markdown” nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.

  This software is provided by the copyright holders and contributors “as is” and any express or implied warranties, including, but not limited to, the implied warranties of merchantability and fitness for a particular purpose are disclaimed. In no event shall the copyright owner or contributors be liable for any direct, indirect, incidental, special, exemplary, or consequential damages (including, but not limited to, procurement of substitute goods or services; loss of use, data, or profits; or business interruption) however caused and on any theory of liability, whether in contract, strict liability, or tort (including negligence or otherwise) arising in any way out of the use of this software, even if advised of the possibility of such damage.
  */

  /*
  Licenze delle icone incluse

  Fonticons, Inc. (https://fontawesome.com)

  --------------------------------------------------------------------------------

  Font Awesome Free License

  Font Awesome Free is free, open source, and GPL friendly. You can use it for
  commercial projects, open source projects, or really almost whatever you want.
  Full Font Awesome Free license: https://fontawesome.com/license/free.

  --------------------------------------------------------------------------------

  # Icons: CC BY 4.0 License (https://creativecommons.org/licenses/by/4.0/)

  The Font Awesome Free download is licensed under a Creative Commons
  Attribution 4.0 International License and applies to all icons packaged
  as SVG and JS file types.

  --------------------------------------------------------------------------------

  # Fonts: SIL OFL 1.1 License

  In the Font Awesome Free download, the SIL OFL license applies to all icons
  packaged as web and desktop font files.

  Copyright (c) 2025 Fonticons, Inc. (https://fontawesome.com)
  with Reserved Font Name: "Font Awesome".

  This Font Software is licensed under the SIL Open Font License, Version 1.1.
  This license is copied below, and is also available with a FAQ at:
  http://scripts.sil.org/OFL

  SIL OPEN FONT LICENSE
  Version 1.1 - 26 February 2007

  PREAMBLE
  The goals of the Open Font License (OFL) are to stimulate worldwide
  development of collaborative font projects, to support the font creation
  efforts of academic and linguistic communities, and to provide a free and
  open framework in which fonts may be shared and improved in partnership
  with others.

  The OFL allows the licensed fonts to be used, studied, modified and
  redistributed freely as long as they are not sold by themselves. The
  fonts, including any derivative works, can be bundled, embedded,
  redistributed and/or sold with any software provided that any reserved
  names are not used by derivative works. The fonts and derivatives,
  however, cannot be released under any other type of license. The
  requirement for fonts to remain under this license does not apply
  to any document created using the fonts or their derivatives.

  DEFINITIONS
  "Font Software" refers to the set of files released by the Copyright
  Holder(s) under this license and clearly marked as such. This may
  include source files, build scripts and documentation.

  "Reserved Font Name" refers to any names specified as such after the
  copyright statement(s).

  "Original Version" refers to the collection of Font Software components as
  distributed by the Copyright Holder(s).

  "Modified Version" refers to any derivative made by adding to, deleting,
  or substituting — in part or in whole — any of the components of the
  Original Version, by changing formats or by porting the Font Software to a
  new environment.

  "Author" refers to any designer, engineer, programmer, technical
  writer or other person who contributed to the Font Software.

  PERMISSION & CONDITIONS
  Permission is hereby granted, free of charge, to any person obtaining
  a copy of the Font Software, to use, study, copy, merge, embed, modify,
  redistribute, and sell modified and unmodified copies of the Font
  Software, subject to the following conditions:

  1) Neither the Font Software nor any of its individual components,
  in Original or Modified Versions, may be sold by itself.

  2) Original or Modified Versions of the Font Software may be bundled,
  redistributed and/or sold with any software, provided that each copy
  contains the above copyright notice and this license. These can be
  included either as stand-alone text files, human-readable headers or
  in the appropriate machine-readable metadata fields within text or
  binary files as long as those fields can be easily viewed by the user.

  3) No Modified Version of the Font Software may use the Reserved Font
  Name(s) unless explicit written permission is granted by the corresponding
  Copyright Holder. This restriction only applies to the primary font name as
  presented to the users.

  4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
  Software shall not be used to promote, endorse or advertise any
  Modified Version, except to acknowledge the contribution(s) of the
  Copyright Holder(s) and the Author(s) or with their explicit written
  permission.

  5) The Font Software, modified or unmodified, in part or in whole,
  must be distributed entirely under this license, and must not be
  distributed under any other license. The requirement for fonts to
  remain under this license does not apply to any document created
  using the Font Software.

  TERMINATION
  This license becomes null and void if any of the above conditions are
  not met.

  DISCLAIMER
  THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
  EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
  MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
  OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
  COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
  INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
  DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
  FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
  OTHER DEALINGS IN THE FONT SOFTWARE.

  --------------------------------------------------------------------------------

  # Code: MIT License (https://opensource.org/licenses/MIT)

  In the Font Awesome Free download, the MIT license applies to all non-font and
  non-icon files.

  Copyright 2025 Fonticons, Inc.

  Permission is hereby granted, free of charge, to any person obtaining a copy of
  this software and associated documentation files (the "Software"), to deal in the
  Software without restriction, including without limitation the rights to use, copy,
  modify, merge, publish, distribute, sublicense, and/or sell copies of the Software,
  and to permit persons to whom the Software is furnished to do so, subject to the
  following conditions:

  The above copyright notice and this permission notice shall be included in all
  copies or substantial portions of the Software.

  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED,
  INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A
  PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
  HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
  OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
  SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

  --------------------------------------------------------------------------------

  # Attribution

  Attribution is required by MIT, SIL OFL, and CC BY licenses. Downloaded Font
  Awesome Free files already contain embedded comments with sufficient
  attribution, so you shouldn't need to do anything additional when using these
  files normally.

  We've kept attribution comments terse, so we ask that you do not actively work
  to remove them from files, especially code. They're a great way for folks to
  learn about Font Awesome.

  --------------------------------------------------------------------------------

  # Brand Icons

  All brand icons are trademarks of their respective owners. The use of these
  trademarks does not indicate endorsement of the trademark holder by Font
  Awesome, nor vice versa. **Please do not use brand logos for any purpose except
  to represent the company, product, or service to which they refer.**
  */
})();
