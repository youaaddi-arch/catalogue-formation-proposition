// ── CRM DATA — Groupe Multi-Entités CFA ──

const ENTITIES = [
  { id: 'pnff',  name: 'PNFF',      city: 'Paris',    sector: 'Hôtellerie-Restauration',   css: 'eb-pnff' },
  { id: 'dbs',   name: 'DBS Paris',  city: 'Province', sector: 'Commerce & Management',     css: 'eb-dbs'  },
  { id: 'pnbs',  name: 'PNBS',       city: 'National', sector: 'Commerce & Management',     css: 'eb-pnbs' },
  { id: 'orcea', name: 'ORCEA',      city: 'Amiens',   sector: 'Commerce & Management',     css: 'eb-orcea'},
  { id: 'pnfb',  name: 'PNFB Paris', city: 'Paris',    sector: 'Bâtiment & Propreté',       css: 'eb-pnfb' },
  { id: 'pba',   name: 'PBA Paris',  city: 'Paris',    sector: 'Petite Enfance & Esthétique',css: 'eb-pba'  },
];

const FORMATIONS = [
  // PNFF
  { id:'f1',  entity:'pnff',  name:'TP Commis de Cuisine',                    rncp:'RNCP37182', level:3, label:'Niveau 3 (CAP)', type:'Titre Professionnel', months:12, sector:'Hôtellerie',    success:84, insert:91 },
  { id:'f2',  entity:'pnff',  name:'TP Employé Polyvalent de Restauration',   rncp:'RNCP37183', level:3, label:'Niveau 3 (CAP)', type:'Titre Professionnel', months:12, sector:'Restauration',  success:88, insert:93 },
  // DBS
  { id:'f3',  entity:'dbs',   name:'TP Conseiller Commercial',                rncp:'RNCP37098', level:4, label:'Niveau 4 (Bac)', type:'Titre Professionnel', months:12, sector:'Commerce',      success:79, insert:87 },
  { id:'f4',  entity:'dbs',   name:'TP Négociateur Technico-Commercial',      rncp:'RNCP37274', level:5, label:'Niveau 5 (Bac+2)', type:'Titre Professionnel',months:18, sector:'Commerce',     success:76, insert:89 },
  { id:'f5',  entity:'dbs',   name:"TP Responsable d'Établissement Marchand", rncp:'RNCP37099', level:5, label:'Niveau 5 (Bac+2)', type:'Titre Professionnel',months:18, sector:'Commerce',     success:82, insert:90 },
  { id:'f6',  entity:'dbs',   name:'MASTER Manager Business Unit',            rncp:'RNCP38001', level:7, label:'Niveau 7 (Bac+5)', type:'Master',            months:24, sector:'Management',    success:91, insert:96 },
  // PNBS
  { id:'f7',  entity:'pnbs',  name:'TP Conseiller Commercial',                rncp:'RNCP37098', level:4, label:'Niveau 4 (Bac)', type:'Titre Professionnel', months:12, sector:'Commerce',      success:81, insert:88 },
  { id:'f8',  entity:'pnbs',  name:'TP Négociateur Technico-Commercial',      rncp:'RNCP37274', level:5, label:'Niveau 5 (Bac+2)', type:'Titre Professionnel',months:18, sector:'Commerce',     success:78, insert:85 },
  { id:'f9',  entity:'pnbs',  name:"TP Responsable d'Établissement Marchand", rncp:'RNCP37099', level:5, label:'Niveau 5 (Bac+2)', type:'Titre Professionnel',months:18, sector:'Commerce',     success:80, insert:88 },
  { id:'f10', entity:'pnbs',  name:'MASTER Manager Business Unit',            rncp:'RNCP38001', level:7, label:'Niveau 7 (Bac+5)', type:'Master',            months:24, sector:'Management',    success:89, insert:94 },
  // ORCEA
  { id:'f11', entity:'orcea', name:'TP Conseiller Commercial',                rncp:'RNCP37098', level:4, label:'Niveau 4 (Bac)', type:'Titre Professionnel', months:12, sector:'Commerce',      success:77, insert:84 },
  { id:'f12', entity:'orcea', name:'TP Négociateur Technico-Commercial',      rncp:'RNCP37274', level:5, label:'Niveau 5 (Bac+2)', type:'Titre Professionnel',months:18, sector:'Commerce',     success:74, insert:82 },
  { id:'f13', entity:'orcea', name:"TP Responsable d'Établissement Marchand", rncp:'RNCP37099', level:5, label:'Niveau 5 (Bac+2)', type:'Titre Professionnel',months:18, sector:'Commerce',     success:79, insert:86 },
  { id:'f14', entity:'orcea', name:'MASTER Manager Business Unit',            rncp:'RNCP38001', level:7, label:'Niveau 7 (Bac+5)', type:'Master',            months:24, sector:'Management',    success:87, insert:93 },
  // PNFB
  { id:'f15', entity:'pnfb',  name:'TP Peintre Décorateur',                   rncp:'RNCP34811', level:3, label:'Niveau 3 (CAP)', type:'Titre Professionnel', months:12, sector:'Bâtiment',      success:82, insert:94 },
  { id:'f16', entity:'pnfb',  name:'TP Électricien du Bâtiment',              rncp:'RNCP34812', level:3, label:'Niveau 3 (CAP)', type:'Titre Professionnel', months:12, sector:'Bâtiment',      success:85, insert:96 },
  { id:'f17', entity:'pnfb',  name:'TP Maçon',                                rncp:'RNCP34813', level:3, label:'Niveau 3 (CAP)', type:'Titre Professionnel', months:12, sector:'Bâtiment',      success:80, insert:92 },
  { id:'f18', entity:'pnfb',  name:"TP Agent de Propreté et d'Hygiène",       rncp:'RNCP34814', level:3, label:'Niveau 3 (CAP)', type:'Titre Professionnel', months:12, sector:'Propreté',      success:86, insert:90 },
  // PBA
  { id:'f19', entity:'pba',   name:'CAP Accompagnant Éducatif Petite Enfance',rncp:'CAP AEPE',  level:3, label:'Niveau 3 (CAP)', type:'CAP',                 months:24, sector:'Petite Enfance',success:88, insert:95 },
  { id:'f20', entity:'pba',   name:'CAP Esthétique Cosmétique Parfumerie',    rncp:'CAP ECP',   level:3, label:'Niveau 3 (CAP)', type:'CAP',                 months:24, sector:'Esthétique',    success:85, insert:91 },
];

const CANDIDATE_STAGES = [
  { id:'s1',  label:'Candidature reçue',        step:1  },
  { id:'s2',  label:'Email bienvenue',           step:2  },
  { id:'s3',  label:'Fiche renseignement',       step:3  },
  { id:'s4',  label:'Convocation entretien',     step:4  },
  { id:'s5',  label:'Évaluation pré-requis',     step:5  },
  { id:'s6',  label:'Test positionnement',       step:6  },
  { id:'s7',  label:'Entretien motivation',      step:7  },
  { id:'s8',  label:'Candidat éligible',         step:8  },
  { id:'s9',  label:'Matching en cours',         step:9  },
  { id:'s10', label:'Profil envoyé',             step:10 },
  { id:'s11', label:'Entretien planifié',        step:11 },
  { id:'s12', label:'Entretien réalisé',         step:12 },
  { id:'s13', label:'Candidat placé',            step:13 },
  { id:'s14', label:'Contrat signé',             step:14 },
  { id:'s15', label:'En formation',              step:15 },
  { id:'s16', label:'Fin de formation',          step:16 },
  { id:'s17', label:'Résultat examen',           step:17 },
  { id:'s18', label:'Enquête à froid',           step:18 },
  { id:'s19', label:'Fidélisation & Upsell',     step:19 },
];

const COMPANY_STAGES = [
  { id:'e1',  label:'Annonce détectée',          step:1  },
  { id:'e2',  label:'Contact trouvé',            step:2  },
  { id:'e3',  label:'Email prospection',         step:3  },
  { id:'e4',  label:'Fiche besoin envoyée',      step:4  },
  { id:'e5',  label:'Besoin identifié',          step:5  },
  { id:'e6',  label:'Appel qualification',       step:6  },
  { id:'e7',  label:'Matching en cours',         step:7  },
  { id:'e8',  label:'Profils envoyés',           step:8  },
  { id:'e9',  label:'Entreprise intéressée',     step:9  },
  { id:'e10', label:'Entretien planifié',        step:10 },
  { id:'e11', label:'Attente retour',            step:11 },
  { id:'e12', label:'Apprenant retenu',          step:12 },
  { id:'e13', label:'Infos complémentaires',     step:13 },
  { id:'e14', label:'Contrat signé',             step:14 },
  { id:'e15', label:'Partenaire actif',          step:15 },
  { id:'e16', label:'Suivi / Renouvellement',    step:16 },
  { id:'e17', label:'Upsell & Développement',    step:17 },
];

const CANDIDATES = [
  { id:'c1',  nom:'Koné',      prenom:'Amara',    age:19, email:'amara.kone@email.com',    tel:'06 12 34 56 78', formation:'f3',  entity:'dbs',   stage:'s9',  persona:'C1', ville:'Paris 18e',    score:72, motiv:4, created:'2026-03-01', conseiller:'Sophie M.',  docs_ok:6,  docs_total:8  },
  { id:'c2',  nom:'Martin',    prenom:'Léa',      age:23, email:'lea.martin@email.com',    tel:'06 23 45 67 89', formation:'f4',  entity:'dbs',   stage:'s8',  persona:'C2', ville:'Vincennes',    score:81, motiv:5, created:'2026-03-05', conseiller:'Thomas B.',  docs_ok:8,  docs_total:8  },
  { id:'c3',  nom:'Benali',    prenom:'Youssef',  age:25, email:'y.benali@email.com',      tel:'06 34 56 78 90', formation:'f6',  entity:'dbs',   stage:'s10', persona:'C3', ville:'Boulogne',     score:88, motiv:5, created:'2026-02-20', conseiller:'Sophie M.',  docs_ok:8,  docs_total:8  },
  { id:'c4',  nom:'Diallo',    prenom:'Fatou',    age:18, email:'f.diallo@email.com',      tel:'06 45 67 89 01', formation:'f1',  entity:'pnff',  stage:'s7',  persona:'C1', ville:'Pantin',       score:65, motiv:4, created:'2026-03-10', conseiller:'Marie L.',   docs_ok:5,  docs_total:8  },
  { id:'c5',  nom:'Dupont',    prenom:'Tom',      age:21, email:'t.dupont@email.com',      tel:'06 56 78 90 12', formation:'f15', entity:'pnfb',  stage:'s13', persona:'C1', ville:'Aubervilliers',score:78, motiv:4, created:'2026-02-15', conseiller:'Karim D.',   docs_ok:13, docs_total:14 },
  { id:'c6',  nom:'Lemaire',   prenom:'Sarah',    age:28, email:'s.lemaire@email.com',     tel:'06 67 89 01 23', formation:'f8',  entity:'pnbs',  stage:'s15', persona:'C2', ville:'Paris 11e',    score:85, motiv:5, created:'2025-09-01', conseiller:'Alex P.',    docs_ok:16, docs_total:17 },
  { id:'c7',  nom:'Traoré',    prenom:'Moussa',   age:20, email:'m.traore@email.com',      tel:'06 78 90 12 34', formation:'f19', entity:'pba',   stage:'s14', persona:'C1', ville:'Montreuil',    score:74, motiv:4, created:'2026-01-20', conseiller:'Marie L.',   docs_ok:14, docs_total:14 },
  { id:'c8',  nom:'Bourgeois', prenom:'Inès',     age:22, email:'i.bourgeois@email.com',   tel:'06 89 01 23 45', formation:'f11', entity:'orcea', stage:'s1',  persona:'C2', ville:'Amiens',       score:null,motiv:null,created:'2026-03-28', conseiller:'Pierre G.',  docs_ok:1,  docs_total:8  },
  { id:'c9',  nom:'Girard',    prenom:'Romain',   age:26, email:'r.girard@email.com',      tel:'06 90 12 34 56', formation:'f5',  entity:'dbs',   stage:'s17', persona:'C3', ville:'Neuilly',      score:92, motiv:5, created:'2025-09-15', conseiller:'Thomas B.',  docs_ok:21, docs_total:21 },
  { id:'c10', nom:'Haddad',    prenom:'Nadia',    age:30, email:'n.haddad@email.com',      tel:'06 01 23 45 67', formation:'f20', entity:'pba',   stage:'s16', persona:'C2', ville:'Paris 15e',    score:79, motiv:4, created:'2025-10-01', conseiller:'Marie L.',   docs_ok:18, docs_total:18 },
  { id:'c11', nom:'Bernard',   prenom:'Lucas',    age:17, email:'l.bernard@email.com',     tel:'06 11 22 33 44', formation:'f16', entity:'pnfb',  stage:'s4',  persona:'C1', ville:'Saint-Denis',  score:null,motiv:null,created:'2026-03-22', conseiller:'Karim D.',   docs_ok:3,  docs_total:8  },
  { id:'c12', nom:'Aït-Said',  prenom:'Samira',   age:24, email:'s.aitsaid@email.com',     tel:'06 22 33 44 55', formation:'f7',  entity:'pnbs',  stage:'s11', persona:'C2', ville:'Clichy',       score:76, motiv:4, created:'2026-03-08', conseiller:'Alex P.',    docs_ok:10, docs_total:11 },
];

const COMPANIES = [
  { id:'e1', nom:'Brasserie Le Marais',        siret:'12345678900012', naf:'5610A', size:'10-49',  sector:'Hôtellerie',    ville:'Paris 4e',           contact:'J.-P. Moreau',   role:'Gérant',     email:'contact@lemarais.fr',         tel:'01 23 45 67 89', stage:'e15', alternants:2, persona:'E1', conseiller:'Sophie M.' },
  { id:'e2', nom:'Groupe Carrefour Market',    siret:'23456789000023', naf:'4711D', size:'500+',   sector:'Commerce',      ville:'Boulogne-Billancourt',contact:'Marie Leclerc',  role:'RRH',        email:'m.leclerc@carrefour.fr',       tel:'01 34 56 78 90', stage:'e17', alternants:4, persona:'E3', conseiller:'Thomas B.' },
  { id:'e3', nom:'Entreprise BATIPRO',         siret:'34567890000034', naf:'4120A', size:'50-99',  sector:'Bâtiment',      ville:'Saint-Denis',        contact:'Ahmed Kacem',    role:'DRH',        email:'a.kacem@batipro.fr',           tel:'01 45 67 89 01', stage:'e8',  alternants:1, persona:'E2', conseiller:'Karim D.'  },
  { id:'e4', nom:'Pharmacie des Lilas',        siret:'45678900000045', naf:'4773Z', size:'1-9',    sector:'Santé & Beauté',ville:'Les Lilas',          contact:'Dr. C. Bonnet',  role:'Directrice', email:'contact@pharmadeslilas.fr',     tel:'01 56 78 90 12', stage:'e9',  alternants:0, persona:'E1', conseiller:'Marie L.'  },
  { id:'e5', nom:'Réseau Mobile+',             siret:'56789000000056', naf:'4742Z', size:'100-499',sector:'Commerce',      ville:'Paris 9e',           contact:'Stéphane Vidal', role:'Resp. RH',   email:'s.vidal@mobile-plus.fr',       tel:'01 67 89 01 23', stage:'e1',  alternants:0, persona:'E2', conseiller:'Alex P.'   },
  { id:'e6', nom:'Crèche Les Petits Pas',      siret:'67890100000067', naf:'8891A', size:'10-49',  sector:'Petite Enfance',ville:'Ivry-sur-Seine',     contact:'Sandrine Petit', role:'Directrice', email:'s.petit@petitspas.fr',         tel:'01 78 90 12 34', stage:'e14', alternants:1, persona:'E1', conseiller:'Marie L.'  },
  { id:'e7', nom:'GS Pro Solutions',           siret:'78901200000078', naf:'8122Z', size:'50-99',  sector:'Propreté',      ville:'Gennevilliers',      contact:'Rachid Maloum',  role:'DRH',        email:'r.maloum@gspro.fr',            tel:'01 89 01 23 45', stage:'e12', alternants:2, persona:'E2', conseiller:'Karim D.'  },
  { id:'e8', nom:'Conseil AMCO SARL',          siret:'89012300000089', naf:'7022Z', size:'10-49',  sector:'Commerce',      ville:'Amiens',             contact:'Laurent Blanc',  role:'Gérant',     email:'l.blanc@amco-conseil.fr',      tel:'03 22 01 23 45', stage:'e5',  alternants:0, persona:'E1', conseiller:'Pierre G.' },
  { id:'e9', nom:'Institut Beauté Prestige',   siret:'90123400000090', naf:'9602A', size:'1-9',    sector:'Esthétique',    ville:'Paris 8e',           contact:'Chloé Renard',   role:'Gérante',    email:'c.renard@beaute-prestige.fr',  tel:'01 40 12 34 56', stage:'e6',  alternants:0, persona:'E1', conseiller:'Marie L.'  },
  { id:'e10',nom:'Leroy Merlin Créteil',       siret:'01234500000010', naf:'4752A', size:'500+',   sector:'Bâtiment',      ville:'Créteil',            contact:'Paul Martineau', role:'RRH',        email:'p.martineau@leroymerlin.fr',   tel:'01 48 01 23 45', stage:'e16', alternants:3, persona:'E3', conseiller:'Karim D.'  },
];

const DOCUMENT_CHECKLIST = [
  { n:1,  phase:'Pré-formation', name:'Fiche candidature',                     auto:true,  source:'CRM' },
  { n:2,  phase:'Pré-formation', name:'Fiche besoin candidat',                 auto:true,  source:'CRM' },
  { n:3,  phase:'Pré-formation', name:'Évaluation des pré-requis',             auto:true,  source:'CRM' },
  { n:4,  phase:'Pré-formation', name:'Test de positionnement',                auto:false, source:'ERP' },
  { n:5,  phase:'Pré-formation', name:'Bilan de positionnement',               auto:true,  source:'ERP' },
  { n:6,  phase:'Pré-formation', name:"Fiche d'adaptation",                    auto:true,  source:'ERP' },
  { n:7,  phase:'Pré-formation', name:'Convention de formation / CERFA TCD',   auto:true,  source:'ERP' },
  { n:8,  phase:'Pré-formation', name:'Convocation à la formation',            auto:true,  source:'CRM' },
  { n:9,  phase:'Entrée',        name:"Attestation d'entrée en formation",     auto:true,  source:'ERP' },
  { n:10, phase:'Entrée',        name:'Certificat de scolarité',               auto:true,  source:'ERP' },
  { n:11, phase:'Entrée',        name:'Attestation remise de matériel',        auto:false, source:'ERP' },
  { n:12, phase:'Entrée',        name:"Livret d'accueil",                      auto:true,  source:'ERP' },
  { n:13, phase:'Entrée',        name:'Règlement intérieur',                   auto:true,  source:'ERP' },
  { n:14, phase:'Entrée',        name:'Programme de formation',                auto:true,  source:'ERP' },
  { n:15, phase:'Entrée',        name:"Livret d'apprentissage",                auto:true,  source:'ERP' },
  { n:16, phase:'Entrée',        name:"Attestation sur l'honneur entrée",      auto:true,  source:'ERP' },
  { n:17, phase:'Pendant',       name:"Modalités d'examen",                   auto:true,  source:'ERP' },
  { n:18, phase:'Fin',           name:"Convocation à l'examen",               auto:true,  source:'ERP' },
  { n:19, phase:'Fin',           name:'Enquête de satisfaction',               auto:true,  source:'CRM' },
  { n:20, phase:'Fin',           name:'Attestation de fin de formation',       auto:true,  source:'ERP' },
  { n:21, phase:'Fin',           name:"Attestation sur l'honneur fin",         auto:true,  source:'ERP' },
];

const VEILLE = [
  { id:'v1', source:'France Compétences', title:'Mise à jour RNCP37098 — TP Conseiller Commercial', date:'2026-03-25', impact:'haut',   entities:['dbs','pnbs','orcea'], resume:'Modification des blocs de compétences et des modalités d\'évaluation à compter du 01/09/2026.' },
  { id:'v2', source:'Légifrance',         title:'Décret n°2026-147 — Revalorisation salaires apprentis', date:'2026-03-20', impact:'moyen', entities:['all'],               resume:'Le barème de rémunération des apprentis est revalorisé de 3 % au 1er juillet 2026.' },
  { id:'v3', source:'AKTO',              title:'Nouvelles priorités de financement AKTO 2026',           date:'2026-03-15', impact:'haut',   entities:['dbs','pnbs','orcea'], resume:"L'OPCO AKTO publie ses nouveaux critères de prise en charge pour les contrats niveaux 5 à 7." },
  { id:'v4', source:'Ministère du Travail',title:'Instruction DGEFP/2026-3 — Contrôle pédagogique CFA', date:'2026-03-10', impact:'moyen', entities:['all'],               resume:'Nouvelles modalités de contrôle pédagogique des CFA par les DREETS à compter d\'avril 2026.' },
  { id:'v5', source:'OCAPIAT',           title:'Barèmes OCAPIAT 2026 — Hôtellerie-Restauration',        date:'2026-03-05', impact:'faible', entities:['pnff'],              resume:'Mise à jour des niveaux de prise en charge pour les formations du secteur HCR.' },
  { id:'v6', source:'Journal Officiel',  title:'Arrêté du 18 mars 2026 — Maître apprentissage',         date:'2026-03-18', impact:'haut',   entities:['all'],               resume:'Modification des conditions de qualification requises pour exercer la fonction de maître d\'apprentissage.' },
];

const EVENTS = [
  { id:'ev1', type:'Job Dating', entity:'dbs',  title:'Job Dating Commerce Avril 2026',       date:'2026-04-15', time:'09h–17h', lieu:'Campus DBS Paris, 25 rue du Commerce',  cands_inv:18, ents_inv:12, cands_conf:11, ents_conf:8  },
  { id:'ev2', type:'JIC',        entity:'pnff', title:'Journée Info Collective Hôtellerie',    date:'2026-04-08', time:'14h–17h', lieu:'Campus PNFF, 12 av. de la Gastronomie', cands_inv:25, ents_inv:0,  cands_conf:14, ents_conf:0  },
  { id:'ev3', type:'Job Dating', entity:'pnfb', title:'Forum Alternance Bâtiment',            date:'2026-04-22', time:'09h–17h', lieu:'Campus PNFB Paris',                     cands_inv:10, ents_inv:7,  cands_conf:7,  ents_conf:5  },
  { id:'ev4', type:'JIC',        entity:'pba',  title:'Journée Info Petite Enfance & Esthétique',date:'2026-05-06',time:'10h–13h',lieu:'Campus PBA Paris',                     cands_inv:30, ents_inv:0,  cands_conf:0,  ents_conf:0  },
  { id:'ev5', type:'Job Dating', entity:'pnbs', title:'Job Dating Management Mai 2026',        date:'2026-05-20', time:'09h–17h', lieu:'Campus PNBS Paris',                     cands_inv:22, ents_inv:15, cands_conf:0,  ents_conf:0  },
];

const INVOICES = [
  { id:'i1', num:'FAC-2026-0142', client:'AKTO',                     type:'OPCO',      amount:4800,  status:'réglée',     issued:'2026-02-01', due:'2026-03-03', formation:'TP NTC — DBS Paris'          },
  { id:'i2', num:'FAC-2026-0167', client:'Groupe Carrefour Market',  type:'Entreprise', amount:2400,  status:'en attente', issued:'2026-03-01', due:'2026-04-01', formation:'Master MBU — DBS Paris'       },
  { id:'i3', num:'FAC-2026-0188', client:'OCAPIAT',                  type:'OPCO',      amount:3200,  status:'en attente', issued:'2026-03-15', due:'2026-04-15', formation:'TP Commis Cuisine — PNFF'     },
  { id:'i4', num:'FAC-2026-0201', client:'France Travail',           type:'Financeur', amount:5600,  status:'litigieuse', issued:'2026-02-15', due:'2026-03-17', formation:'TP Conseiller Commercial — ORCEA' },
  { id:'i5', num:'FAC-2026-0215', client:'Crèche Les Petits Pas',   type:'Entreprise', amount:1200,  status:'réglée',     issued:'2026-03-20', due:'2026-04-20', formation:'CAP AEPE — PBA Paris'         },
  { id:'i6', num:'FAC-2026-0228', client:'GS Pro Solutions',         type:'Entreprise', amount:2800,  status:'en attente', issued:'2026-03-25', due:'2026-04-25', formation:"TP Agent Propreté — PNFB Paris" },
  { id:'i7', num:'FAC-2026-0235', client:'ATLAS',                    type:'OPCO',      amount:6400,  status:'en attente', issued:'2026-03-28', due:'2026-04-28', formation:'Master MBU — PNBS'            },
];

const PLANNING = [
  { id:'p1', name:'Claire Dubois',    role:'Formatrice Commerce',  entity:'dbs',   heures_mois:72, heures_contrat:80, type:'CDI',          color:'#1A7340' },
  { id:'p2', name:'Marc Lefebvre',    role:'Formateur Bâtiment',   entity:'pnfb',  heures_mois:64, heures_contrat:70, type:'Indépendant',  color:'#C0392B' },
  { id:'p3', name:'Aicha Benali',     role:'Formatrice Commerce',  entity:'pnbs',  heures_mois:80, heures_contrat:80, type:'CDI',          color:'#1A4F8A' },
  { id:'p4', name:'Thierry Garnier',  role:'Formateur Cuisine',    entity:'pnff',  heures_mois:55, heures_contrat:60, type:'Indépendant',  color:'#D68910' },
  { id:'p5', name:'Julie Morel',      role:'Formatrice Petite Enf.',entity:'pba',  heures_mois:76, heures_contrat:80, type:'CDD',          color:'#7D3C98' },
  { id:'p6', name:'Karim Oualid',     role:'Formateur Management', entity:'orcea', heures_mois:68, heures_contrat:75, type:'Indépendant',  color:'#6C3483' },
];

const CONSEILLERS = ['Sophie M.','Thomas B.','Marie L.','Karim D.','Alex P.','Pierre G.'];

const KPI = {
  candidats_pipeline: 247,
  candidats_places:    89,
  taux_placement:      76,
  entreprises_actives: 142,
  contrats_signes:     94,
  ca_pipeline:         428000,
  docs_manquants:      23,
  entretiens_semaine:  12,
  ca_mensuel:          38400,
  taux_reussite:       83,
};

// Helper functions
function entityCss(id) {
  const e = ENTITIES.find(x => x.id === id);
  return e ? e.css : 'eb-all';
}
function entityName(id) {
  const e = ENTITIES.find(x => x.id === id);
  return e ? e.name : id;
}
function formationName(id) {
  const f = FORMATIONS.find(x => x.id === id);
  return f ? f.name : id;
}
function stageCandLabel(id) {
  const s = CANDIDATE_STAGES.find(x => x.id === id);
  return s ? s.label : id;
}
function stageCompLabel(id) {
  const s = COMPANY_STAGES.find(x => x.id === id);
  return s ? s.label : id;
}
function fmtMoney(n) {
  return new Intl.NumberFormat('fr-FR', { style:'currency', currency:'EUR', minimumFractionDigits:0 }).format(n);
}
function fmtDate(str) {
  if (!str) return '—';
  const d = new Date(str);
  return d.toLocaleDateString('fr-FR', { day:'2-digit', month:'short', year:'numeric' });
}
function initials(prenom, nom) {
  return ((prenom||'')[0]||(nom||'')[0]||'?').toUpperCase() + ((nom||'')[0]||'').toUpperCase();
}
