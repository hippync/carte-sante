/* Ligne 2, Première ligne : six stations. Après le signe =, tout est du JSON valide. */
(window.CARTE ??= {}).stations2 = [
 {
  "id": "medecin",
  "numero": "2.1",
  "ligne": "premiere-ligne",
  "titre": "Médecin de famille",
  "carte": {
   "x": 700,
   "y": 490,
   "etiquette": "d"
  },
  "question": "À quoi sert un suivi, et comment trouver quelqu’un ?",
  "definition": "Le médecin qui vous suit dans le temps, pour l’ensemble de votre santé.",
  "role": "Il connaît votre histoire, traite les problèmes courants, suit les maladies chroniques et demande l’avis d’un spécialiste au besoin.",
  "schema": {
   "type": "etapes",
   "titre": "S’inscrire auprès d’un médecin",
   "sous": "Par le Guichet d’accès à un médecin de famille (GAMF).",
   "etapes": [
    [
     "S’enregistrer",
     "En ligne, par le Carnet santé Québec ou par téléphone, avec une carte d’assurance maladie valide"
    ],
    [
     "Recevoir une priorité",
     "Elle dépend de votre état de santé, pas seulement de l’ordre d’arrivée"
    ],
    [
     "Garder ses coordonnées à jour",
     "Sans réponse de votre part, la demande peut être suspendue"
    ],
    [
     "Être attribué",
     "À un médecin, à une IPS ou à un groupe de médecins"
    ]
   ],
   "note": "Le délai ne peut pas être prévu avec précision. En attendant, le GAP répond aux besoins ponctuels."
  },
  "corps": "Tension, diabète, douleurs, suivi de grossesse, renouvellements : il voit l’ensemble plutôt qu’un organe.",
  "esprit": "Il peut évaluer une dépression ou un trouble anxieux, proposer un traitement et diriger vers la psychothérapie ou la psychiatrie.",
  "intervenants": [
   [
    "Médecin de famille",
    "Diagnostique, prescrit, suit et dirige"
   ],
   [
    "IPS de première ligne",
    "Peut assurer un suivi semblable"
   ],
   [
    "GAMF",
    "Gère la liste d’attente"
   ],
   [
    "RAMQ",
    "Paie les services couverts"
   ]
  ],
  "exemple": "Une patiente consulte pour des maux de dos. En parlant, elle mentionne qu’elle ne dort plus depuis des mois. Son médecin, qui la connaît, s’occupe des deux.",
  "confondre": [
   [
    "GAMF",
    "La liste d’attente pour être suivi à long terme."
   ],
   [
    "GAP",
    "Le service qui répond à un besoin ponctuel pendant l’attente."
   ]
  ],
  "notions": [
   {
    "terme": "GAMF",
    "definition": "Guichet d’accès à un médecin de famille : la liste d’attente officielle pour obtenir un suivi."
   },
   {
    "terme": "Omnipraticien",
    "definition": "L’autre nom du médecin de famille."
   },
   {
    "terme": "Rendez-vous santé Québec",
    "definition": "Le service en ligne pour prendre un rendez-vous en médecine de famille."
   }
  ],
  "motsCles": "GAMF, omnipraticien, inscription, liste d’attente, rendez-vous, suivi",
  "contentType": "organisation",
  "lastReviewed": "2026-12-25",
  "reviewFrequency": "trimestrielle",
  "sources": [
   "gamf",
   "partenaires",
   "carnet"
  ]
 },
 {
  "id": "gmf",
  "numero": "2.2",
  "ligne": "premiere-ligne",
  "titre": "GMF et cliniques",
  "carte": {
   "x": 700,
   "y": 590,
   "etiquette": "d"
  },
  "question": "En quoi un GMF diffère-t-il d’une clinique ordinaire ?",
  "definition": "Un groupe de médecine de famille réunit des médecins et d’autres professionnels qui se partagent le suivi des patients inscrits.",
  "role": "Si votre médecin est absent, un collègue du groupe a accès à votre dossier. L’équipe permet aussi de voir la bonne personne sans toujours passer par le médecin.",
  "schema": {
   "type": "colonnes",
   "titre": "Quatre sortes de cliniques",
   "sous": "Le nom sur la façade ne dit pas tout : vérifiez qui peut y consulter.",
   "colonnes": [
    {
     "titre": "Dans le régime public",
     "lignes": [
      [
       "GMF",
       "Équipe qui suit des patients inscrits"
      ],
      [
       "GMF-U",
       "GMF universitaire, où la relève est formée sous supervision"
      ],
      [
       "GMF-A/R",
       "GMF « accès/réseau », qui reçoit aussi des gens sans médecin de famille"
      ]
     ]
    },
    {
     "titre": "Autres cliniques",
     "lignes": [
      [
       "Clinique hors GMF",
       "Médecins participants : visite couverte"
      ],
      [
       "Clinique privée",
       "Médecins non participants : visite aux frais du patient"
      ]
     ]
    }
   ]
  },
  "corps": "Infirmières, physiothérapeutes, nutritionnistes ou inhalothérapeutes peuvent faire partie de l’équipe.",
  "esprit": "Beaucoup de GMF comptent une travailleuse sociale ou un travailleur social, parfois une ou un psychologue. Demandez à votre clinique.",
  "intervenants": [
   [
    "Médecins et IPS",
    "Évaluent, traitent, prescrivent"
   ],
   [
    "Personnel infirmier",
    "Suit les maladies chroniques, enseigne, évalue"
   ],
   [
    "Travail social et psychologie",
    "Soutien psychosocial"
   ],
   [
    "Pharmacien de GMF",
    "Révise et ajuste les traitements"
   ]
  ],
  "exemple": "Votre médecin est en congé et votre toux empire. Un autre médecin du même GMF vous reçoit et voit déjà votre dossier.",
  "confondre": [
   [
    "GMF",
    "Un regroupement de professionnels autour de patients inscrits."
   ],
   [
    "CLSC",
    "Un établissement public qui sert un territoire, inscrit ou non."
   ]
  ],
  "notions": [
   {
    "terme": "GMF",
    "definition": "Groupe de médecine de famille."
   },
   {
    "terme": "GMF-U",
    "definition": "Groupe de médecine de famille universitaire, qui forme la relève."
   },
   {
    "terme": "Médecin participant",
    "definition": "Un médecin payé par la RAMQ : la visite couverte ne coûte rien au patient."
   }
  ],
  "motsCles": "Clinique, sans rendez-vous, équipe, GMF-U, GMF-A, GMF-R, super-clinique",
  "contentType": "organisation",
  "lastReviewed": "2026-12-25",
  "reviewFrequency": "trimestrielle",
  "sources": [
   "gmf",
   "partenaires"
  ]
 },
 {
  "id": "gap",
  "numero": "2.3",
  "ligne": "premiere-ligne",
  "titre": "GAP",
  "carte": {
   "x": 480,
   "y": 700,
   "etiquette": "h"
  },
  "question": "Que faire quand on n’a pas de médecin de famille ?",
  "definition": "Le Guichet d’accès à la première ligne aide les personnes sans médecin de famille ni IPS à trouver le bon service.",
  "role": "Il évalue le besoin et dirige vers la bonne porte : pharmacie, infirmière, médecin, service psychosocial ou soins à la maison. Il trouve un rendez-vous si c’est nécessaire.",
  "schema": {
   "type": "etapes",
   "titre": "Une demande au GAP",
   "sous": "Pour un besoin non urgent.",
   "etapes": [
    [
     "Faire la demande",
     "En ligne, ou au 811, option 3"
    ],
    [
     "Être rappelé",
     "Le GAP fait jusqu’à trois tentatives"
    ],
    [
     "Être évalué",
     "Une infirmière ou un infirmier précise le besoin"
    ],
    [
     "Être dirigé",
     "Vers un conseil, un service ou un rendez-vous"
    ]
   ],
   "note": "Les heures de rappel varient d’une région à l’autre."
  },
  "corps": "Infection, douleur persistante, renouvellement, blessure mineure : on vous dirige sans passer par l’urgence.",
  "esprit": "Le GAP couvre aussi les besoins psychosociaux. Son service en ligne aide à évaluer un besoin en santé mentale, pour soi ou pour un proche.",
  "intervenants": [
   [
    "Personnel administratif",
    "Prend les premiers renseignements"
   ],
   [
    "Personnel infirmier",
    "Évalue et dirige"
   ],
   [
    "Cliniques, pharmacies, CLSC",
    "Reçoivent les personnes dirigées"
   ]
  ],
  "exemple": "Sans médecin de famille, vous avez mal à l’oreille depuis quatre jours. Le GAP vous rappelle et vous obtient une place le lendemain dans une clinique voisine.",
  "confondre": [
   [
    "GAP",
    "Un besoin ponctuel, maintenant."
   ],
   [
    "GAMF",
    "Une inscription pour un suivi à long terme."
   ],
   [
    "Urgence",
    "Une situation grave ou qui ne peut pas attendre."
   ]
  ],
  "notions": [
   {
    "terme": "GAP",
    "definition": "Guichet d’accès à la première ligne, joignable en ligne ou au 811, option 3."
   },
   {
    "terme": "Première ligne",
    "definition": "Les services que l’on consulte en premier, près de chez soi, pour les besoins courants."
   }
  ],
  "motsCles": "Sans médecin, orphelin, 811 option 3, rendez-vous, guichet",
  "contentType": "orientation",
  "lastReviewed": "2026-12-25",
  "reviewFrequency": "mensuelle",
  "sources": [
   "gap",
   "info-sante",
   "aide-mentale"
  ]
 },
 {
  "id": "ips",
  "numero": "2.4",
  "ligne": "premiere-ligne",
  "titre": "IPS",
  "carte": {
   "x": 400,
   "y": 820,
   "etiquette": "d"
  },
  "question": "Qu’est-ce qu’une infirmière praticienne spécialisée peut faire ?",
  "definition": "Une infirmière ou un infirmier avec une formation universitaire avancée, qui peut diagnostiquer, prescrire et suivre des patients.",
  "role": "L’IPS prend en charge des problèmes de santé de façon autonome, dans sa spécialité, et travaille avec le reste de l’équipe.",
  "schema": {
   "type": "colonnes",
   "titre": "Ce qu’une IPS fait, et où",
   "sous": "Cinq spécialités : première ligne, santé mentale, pédiatrie, soins aux adultes et néonatalogie.",
   "colonnes": [
    {
     "titre": "Ses gestes",
     "lignes": [
      [
       "Diagnostiquer",
       "Des maladies de son domaine"
      ],
      [
       "Prescrire",
       "Examens et médicaments"
      ],
      [
       "Diriger",
       "Vers un spécialiste ou un autre professionnel"
      ],
      [
       "Suivre",
       "Grossesse, maladie chronique, arrêt de travail"
      ]
     ]
    },
    {
     "titre": "Ses lieux",
     "lignes": [
      [
       "Clinique publique d’IPS",
       "Certaines suivent des personnes inscrites au GAMF"
      ],
      [
       "GMF et CLSC",
       "Avec le reste de l’équipe"
      ],
      [
       "Hôpital et CHSLD",
       "Selon la spécialité"
      ],
      [
       "Aire ouverte",
       "Pour les 12 à 25 ans"
      ]
     ]
    }
   ]
  },
  "corps": "Hypertension, diabète, infections, entorses, suivi de grossesse et suivi des enfants.",
  "esprit": "La spécialité en santé mentale existe : ces IPS évaluent et traitent des troubles mentaux, notamment en CLSC.",
  "intervenants": [
   [
    "IPS",
    "Diagnostique, prescrit, suit"
   ],
   [
    "Médecins partenaires",
    "Collaborent et prennent le relais au besoin"
   ],
   [
    "Ordre des infirmières et infirmiers",
    "Délivre le permis et surveille la pratique"
   ]
  ],
  "exemple": "Une IPS suit la grossesse d’une patiente, puis son bébé. Quand elle remarque des signes de dépression après l’accouchement, elle organise l’aide sans délai.",
  "confondre": [
   [
    "Infirmière clinicienne",
    "Évalue, soigne et enseigne, sans poser tous les diagnostics d’une IPS."
   ],
   [
    "IPS",
    "Peut diagnostiquer des maladies et prescrire des traitements."
   ]
  ],
  "notions": [
   {
    "terme": "IPS",
    "definition": "Infirmière praticienne spécialisée : elle peut diagnostiquer, prescrire et assurer un suivi."
   },
   {
    "terme": "IPSPL",
    "definition": "Une IPS en soins de première ligne, qui peut inscrire et suivre des patients."
   }
  ],
  "motsCles": "Infirmière praticienne, superinfirmière, prescription, IPSPL, clinique IPS",
  "contentType": "concept",
  "lastReviewed": "2026-12-25",
  "reviewFrequency": "annuelle",
  "sources": [
   "ips",
   "gamf"
  ]
 },
 {
  "id": "pharmaciens",
  "numero": "2.5",
  "ligne": "premiere-ligne",
  "titre": "Pharmaciens",
  "carte": {
   "x": 540,
   "y": 920,
   "etiquette": "b"
  },
  "question": "Que peut-on régler directement à la pharmacie ?",
  "definition": "Des spécialistes du médicament, accessibles près de chez vous, qui peuvent aussi évaluer et traiter certains problèmes.",
  "role": "Ils préparent et surveillent vos traitements, ajustent des doses, prolongent des ordonnances et prescrivent dans les cas prévus par la loi.",
  "schema": {
   "type": "etapes",
   "titre": "Ce qui a changé le 9 décembre 2026",
   "sous": "Ces services s’installent peu à peu. Appelez votre pharmacie avant de vous déplacer.",
   "etapes": [
    [
     "Problèmes courants",
     "Évaluer et prescrire au besoin : infection urinaire, conjonctivite, herpès labial…"
    ],
    [
     "Maladies chroniques",
     "Ajouter ou ajuster un médicament pour une maladie déjà diagnostiquée"
    ],
    [
     "Prévention",
     "Prescrire, par exemple, pour cesser de fumer ou pour la contraception"
    ],
    [
     "Vaccins",
     "Vacciner sans limite d’âge"
    ]
   ],
   "note": "La plupart de ces services sont gratuits. Le médicament prescrit reste à payer selon votre régime d’assurance."
  },
  "corps": "Hypertension, diabète, cholestérol, hypothyroïdie : le pharmacien peut ajuster le traitement.",
  "esprit": "Le trouble de l’anxiété généralisée figure parmi les exemples de maladies suivies. Parlez-lui avant d’arrêter un antidépresseur.",
  "intervenants": [
   [
    "Pharmacien communautaire",
    "À la pharmacie du quartier"
   ],
   [
    "Pharmacien d’établissement",
    "À l’hôpital ou en CHSLD"
   ],
   [
    "Pharmacien de GMF",
    "Avec l’équipe de la clinique"
   ]
  ],
  "exemple": "Samedi matin, vous avez les symptômes d’une infection urinaire. Votre pharmacienne vous pose des questions, puis prescrit un traitement ou vous dirige ailleurs si le cas est plus complexe.",
  "confondre": [
   [
    "Service du pharmacien",
    "Souvent gratuit : évaluation, conseil, prescription."
   ],
   [
    "Médicament",
    "Payé par votre régime public ou privé, avec souvent une part à votre charge."
   ]
  ],
  "notions": [
   {
    "terme": "Prolonger une ordonnance",
    "definition": "Renouveler un traitement pour éviter une interruption, selon le jugement du pharmacien."
   },
   {
    "terme": "Pharmacien propriétaire",
    "definition": "Au Québec, seul un pharmacien peut posséder une pharmacie."
   }
  ],
  "motsCles": "Pharmacie, ordonnance, prescrire, renouvellement, vaccin, infection urinaire, loi 67",
  "contentType": "organisation",
  "lastReviewed": "2026-12-25",
  "reviewFrequency": "trimestrielle",
  "sources": [
   "pharmaciens",
   "partenaires"
  ]
 },
 {
  "id": "clsc",
  "numero": "2.6",
  "ligne": "premiere-ligne",
  "titre": "CLSC",
  "carte": {
   "x": 720,
   "y": 920,
   "etiquette": "b"
  },
  "question": "À quoi sert un CLSC ?",
  "definition": "Le centre local de services communautaires offre des soins et des services sociaux de proximité à la population de son territoire.",
  "role": "C’est la porte du quartier pour les soins courants, le soutien à domicile et l’aide psychosociale. Les services varient d’un CLSC à l’autre.",
  "schema": {
   "type": "colonnes",
   "titre": "Deux familles de services sous un même toit",
   "sous": "C’est l’un des rares endroits qui réunit d’emblée la santé et le social.",
   "colonnes": [
    {
     "titre": "Santé",
     "lignes": [
      [
       "Soins infirmiers",
       "Plaies, prélèvements, vaccins, contraception"
      ],
      [
       "Consultations",
       "Médecin ou IPS, selon l’endroit"
      ],
      [
       "Soutien à domicile",
       "Évaluation et organisation des services"
      ]
     ]
    },
    {
     "titre": "Social et santé mentale",
     "lignes": [
      [
       "Accueil psychosocial",
       "Sans rendez-vous et sans référence médicale"
      ],
      [
       "Santé mentale",
       "Équipe pour jeunes et adultes"
      ],
      [
       "Intervention de crise",
       "Équipe disponible jour et nuit"
      ]
     ]
    }
   ]
  },
  "corps": "Changer un pansement, faire une prise de sang, recevoir un vaccin ou organiser des soins à la maison.",
  "esprit": "On peut se présenter à l’accueil psychosocial sans rendez-vous. Ni diagnostic ni référence ne sont exigés.",
  "intervenants": [
   [
    "Personnel infirmier",
    "Soins courants et suivis"
   ],
   [
    "Travail social et psychologie",
    "Accueil, soutien, thérapie"
   ],
   [
    "Équipe de soutien à domicile",
    "Évalue les besoins et planifie les heures"
   ]
  ],
  "exemple": "Après une rupture difficile, Karim n’arrive plus à travailler. Il se présente à l’accueil de son CLSC, où une travailleuse sociale évalue la situation et propose un suivi.",
  "confondre": [
   [
    "CLSC",
    "Établissement public de services de proximité."
   ],
   [
    "GMF",
    "Regroupement de professionnels de première ligne."
   ],
   [
    "Hôpital",
    "Soins spécialisés, urgence et séjours."
   ]
  ],
  "notions": [
   {
    "terme": "Accueil psychosocial",
    "definition": "La porte d’entrée du CLSC pour une difficulté sociale ou psychologique."
   },
   {
    "terme": "Aire ouverte",
    "definition": "Des lieux gratuits pour les 12 à 25 ans : santé physique, santé mentale, sexualité, soutien."
   },
   {
    "terme": "Sage-femme",
    "definition": "Une professionnelle qui suit les grossesses normales et le bébé jusqu’à six semaines, sans frais avec la carte."
   }
  ],
  "motsCles": "Prise de sang, pansement, travailleuse sociale, quartier, sans rendez-vous, Aire ouverte, grossesse",
  "contentType": "concept",
  "lastReviewed": "2026-12-25",
  "reviewFrequency": "annuelle",
  "sources": [
   "clsc",
   "aire-ouverte",
   "sage-femme"
  ]
 }
];
