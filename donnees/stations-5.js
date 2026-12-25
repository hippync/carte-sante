/* Ligne 5, Organisation et argent : six stations. Après le signe =, tout est du JSON valide. */
(window.CARTE ??= {}).stations5 = [
 {
  "id": "ministere",
  "numero": "5.1",
  "ligne": "organisation",
  "titre": "Ministère",
  "carte": {
   "x": 1010,
   "y": 180,
   "etiquette": "h"
  },
  "question": "Qui fixe les priorités du système ?",
  "definition": "Le ministère de la Santé, de la Prévention et des Aînés décide des orientations, des règles et du budget.",
  "role": "Il dit où aller et avec quel argent. Il ne gère pas les hôpitaux au quotidien : c’est le travail de Santé Québec.",
  "schema": {
   "type": "chemins",
   "titre": "De la décision au service",
   "sous": "Schéma simplifié.",
   "depart": [
    "Ministère",
    "Orientations, lois, budget, résultats attendus"
   ],
   "voies": [
    [
     "Santé Québec",
     "Gère les opérations et les établissements"
    ],
    [
     "RAMQ",
     "Administre l’assurance maladie et l’assurance médicaments"
    ]
   ],
   "arrivee": [
    "Vous",
    "Des services dans votre région"
   ]
  },
  "corps": "Il fixe des cibles comme l’accès aux chirurgies ou aux médecins de famille.",
  "esprit": "Il établit aussi les plans en santé mentale, en itinérance et en dépendance. Une personne est ministre déléguée à la Santé mentale et aux Services sociaux.",
  "intervenants": [
   [
    "Ministre et ministres délégués",
    "Décident et rendent des comptes à l’Assemblée nationale"
   ],
   [
    "Sous-ministre et équipes",
    "Préparent et suivent les politiques"
   ],
   [
    "Santé publique nationale",
    "Conseille et protège la population"
   ],
   [
    "INESSS et INSPQ",
    "Fournissent des avis scientifiques"
   ]
  ],
  "exemple": "Le ministère décide de réduire l’attente en chirurgie et fixe une cible. Santé Québec organise les blocs opératoires pour l’atteindre.",
  "confondre": [
   [
    "Ministère",
    "Décide : quoi, pourquoi, avec quel budget."
   ],
   [
    "Santé Québec",
    "Gère : comment, où, avec quelles équipes."
   ]
  ],
  "notions": [
   {
    "terme": "Ministère de la Santé, de la Prévention et des Aînés",
    "definition": "Le nom actuel du ministère, longtemps appelé ministère de la Santé et des Services sociaux (MSSS)."
   },
   {
    "terme": "INSPQ",
    "definition": "Institut national de santé publique du Québec : expertise en santé publique."
   }
  ],
  "motsCles": "MSSS, MSPA, ministre, politique, loi, gouvernement, orientation",
  "contentType": "organisation",
  "lastReviewed": "2026-12-25",
  "reviewFrequency": "trimestrielle",
  "sources": [
   "structure",
   "ministres",
   "sq-role"
  ]
 },
 {
  "id": "sante-quebec",
  "numero": "5.2",
  "ligne": "organisation",
  "titre": "Santé Québec",
  "carte": {
   "x": 800,
   "y": 180,
   "etiquette": "h"
  },
  "question": "Qui fait fonctionner le réseau au quotidien ?",
  "definition": "La société d’État qui coordonne les services publics et emploie le personnel du réseau.",
  "role": "Elle gère les opérations, uniformise les pratiques et chapeaute les établissements qui offrent les services dans chaque région.",
  "alerte": "En transition. En novembre 2026, le gouvernement a annoncé vouloir abolir la haute direction de Santé Québec, mettre fin à son statut de société d’État et décentraliser le réseau. Au 25 décembre 2026, nous n’avons trouvé ni loi adoptée ni calendrier officiel. La structure décrite ici est encore en place.",
  "schema": {
   "type": "etapes",
   "titre": "Les étapes d’une structure récente",
   "sous": "Un système qui a souvent changé depuis sa création en 1971.",
   "etapes": [
    [
     "Décembre 2023",
     "La loi sur la gouvernance du système est adoptée"
    ],
    [
     "Mai 2024",
     "Santé Québec est créée et commence ses activités"
    ],
    [
     "1er décembre 2024",
     "La majorité de la loi s’applique : les CISSS et les CIUSSS deviennent des établissements de Santé Québec"
    ],
    [
     "Novembre 2026",
     "Le gouvernement annonce vouloir abolir la haute direction et le statut de société d’État"
    ]
   ]
  },
  "corps": "Elle gère les hôpitaux, les CLSC, les CHSLD et les centres de réadaptation publics.",
  "esprit": "Info-Social, les équipes en santé mentale et la protection de la jeunesse relèvent de ses établissements.",
  "intervenants": [
   [
    "Conseil d’administration",
    "15 membres"
   ],
   [
    "Établissements territoriaux",
    "Les anciens CISSS et CIUSSS, par région"
   ],
   [
    "Établissements spécialisés",
    "Certains centres universitaires et instituts"
   ],
   [
    "Bureau de certification",
    "Vérifie des produits technologiques, dont des outils d’IA"
   ]
  ],
  "exemple": "Une infirmière de Laval veut travailler en Estrie. L’employeur est le même : elle ne repart pas de zéro.",
  "confondre": [
   [
    "CISSS et CIUSSS",
    "Les anciens noms des établissements territoriaux, encore très utilisés."
   ],
   [
    "Santé Québec",
    "L’organisation qui les regroupe."
   ]
  ],
  "notions": [
   {
    "terme": "Établissement territorial",
    "definition": "L’organisation qui offre hôpital, CLSC et hébergement sur un territoire."
   },
   {
    "terme": "CISSS et CIUSSS",
    "definition": "Centres intégrés de santé et de services sociaux, universitaires ou non. Depuis décembre 2024, ce sont des établissements de Santé Québec."
   }
  ],
  "motsCles": "CISSS, CIUSSS, réforme, abolition, établissement, employeur, gouvernance",
  "contentType": "organisation",
  "lastReviewed": "2026-12-25",
  "reviewFrequency": "trimestrielle",
  "sources": [
   "structure",
   "sq-role",
   "sq-avenir"
  ]
 },
 {
  "id": "ramq",
  "numero": "5.3",
  "ligne": "organisation",
  "titre": "RAMQ",
  "carte": {
   "x": 390,
   "y": 280,
   "etiquette": "d"
  },
  "question": "Que paie l’assurance publique, et que ne paie-t-elle pas ?",
  "definition": "La Régie de l’assurance maladie du Québec administre l’assurance maladie et le régime public d’assurance médicaments.",
  "role": "Elle inscrit les personnes, paie les médecins et rembourse les médicaments couverts. Elle ne gère ni les hôpitaux ni les rendez-vous.",
  "schema": {
   "type": "tableau",
   "titre": "Couvert ou non ? Les grandes lignes",
   "colonnes": [
    "Service",
    "Couverture publique"
   ],
   "lignes": [
    [
     "Médecin et psychiatre participants",
     "Oui"
    ],
    [
     "Hôpital, chirurgie nécessaire",
     "Oui"
    ],
    [
     "Psychologue",
     "Oui dans le réseau public, non au privé"
    ],
    [
     "Physiothérapie",
     "Oui dans le réseau public, non au privé"
    ],
    [
     "Dentiste",
     "Surtout les moins de 10 ans et certains prestataires d’aide financière"
    ],
    [
     "Examen de la vue",
     "Surtout les moins de 18 ans et les 65 ans et plus"
    ],
    [
     "Médicaments",
     "Oui avec le régime public ou un régime privé, avec une part à payer"
    ]
   ],
   "note": "Des conditions s’appliquent. Vérifiez auprès de la RAMQ avant d’engager une dépense. Un régime fédéral de soins dentaires existe aussi, selon le revenu."
  },
  "corps": "Visites médicales, opérations, séjours à l’hôpital, une partie des médicaments.",
  "esprit": "Le psychiatre et les antidépresseurs sont couverts selon les règles habituelles. La thérapie au privé ne l’est pas : c’est l’un des plus grands trous de la couverture.",
  "intervenants": [
   [
    "RAMQ",
    "Inscrit, paie, rembourse et contrôle"
   ],
   [
    "Assureurs privés",
    "Couvrent les médicaments et d’autres soins par l’employeur"
   ],
   [
    "Revenu Québec",
    "Perçoit la prime d’assurance médicaments"
   ],
   [
    "Régime canadien de soins dentaires",
    "Programme fédéral distinct"
   ]
  ],
  "exemple": "Du 1er juillet 2026 au 30 juin 2027, une personne au régime public paie d’abord 21,25 $ par mois à la pharmacie, puis 30 % du reste, jusqu’à 105,25 $ par mois.",
  "confondre": [
   [
    "Franchise",
    "Le premier montant payé chaque mois."
   ],
   [
    "Coassurance",
    "Le pourcentage payé ensuite."
   ],
   [
    "Prime",
    "Le montant annuel payé avec la déclaration de revenus, jusqu’à 789 $."
   ]
  ],
  "notions": [
   {
    "terme": "RAMQ",
    "definition": "Régie de l’assurance maladie du Québec."
   },
   {
    "terme": "Franchise",
    "definition": "La somme à payer chaque mois avant que l’assurance médicaments commence à contribuer."
   },
   {
    "terme": "Coassurance",
    "definition": "La part du coût qui reste à payer après la franchise : 30 % au régime public."
   }
  ],
  "motsCles": "Assurance, remboursement, dentiste, lunettes, prime, franchise, médicaments, couvert",
  "contentType": "organisation",
  "lastReviewed": "2026-12-25",
  "reviewFrequency": "trimestrielle",
  "sources": [
   "ramq-medicaments",
   "regimes",
   "ramq-services",
   "ramq-optometrie",
   "dentaire-federal"
  ]
 },
 {
  "id": "financement",
  "numero": "5.4",
  "ligne": "organisation",
  "titre": "Financement",
  "carte": {
   "x": 540,
   "y": 370,
   "etiquette": "h"
  },
  "question": "D’où vient l’argent de la santé ?",
  "definition": "L’argent des impôts, des taxes, des cotisations et des transferts fédéraux, qui paie la plus grande partie des soins.",
  "role": "Mettre les coûts en commun permet à chacun d’être soigné selon ses besoins plutôt que selon ses moyens.",
  "schema": {
   "type": "barres",
   "titre": "Les dépenses de santé au Québec en 2026",
   "sous": "Prévision de l’Institut canadien d’information sur la santé : 89,3 milliards de dollars au total.",
   "lignes": [
    {
     "nom": "Dépenses publiques",
     "valeur": 65.5,
     "affiche": "65,5 G$"
    },
    {
     "nom": "Dépenses privées",
     "valeur": 23.8,
     "affiche": "23,8 G$"
    }
   ],
   "note": "La part publique représente 73,4 % du total. Le privé comprend les assurances et ce que les gens paient directement."
  },
  "corps": "Hôpitaux, médecins, médicaments et équipements prennent la plus grande part.",
  "esprit": "La part réservée à la santé mentale est un débat récurrent : ses besoins se voient moins, et une partie des coûts retombe sur les personnes elles-mêmes.",
  "intervenants": [
   [
    "Gouvernement du Québec",
    "Perçoit impôts et taxes, vote le budget"
   ],
   [
    "Gouvernement fédéral",
    "Verse des transferts et fixe de grands principes"
   ],
   [
    "Employeurs et particuliers",
    "Cotisent au Fonds des services de santé"
   ],
   [
    "Ménages et assureurs privés",
    "Paient ce qui n’est pas couvert"
   ]
  ],
  "exemple": "Une opération de la hanche ne vous coûte rien à l’hôpital. Elle est pourtant payée : par vos impôts, ceux de vos voisins et les transferts d’Ottawa.",
  "confondre": [
   [
    "Gratuit",
    "Rien à payer au moment du soin."
   ],
   [
    "Financé collectivement",
    "Payé d’avance, par les impôts et les cotisations."
   ]
  ],
  "notions": [
   {
    "terme": "Transferts fédéraux",
    "definition": "L’argent versé par Ottawa aux provinces, notamment pour la santé."
   },
   {
    "terme": "Fonds des services de santé",
    "definition": "Un fonds alimenté surtout par les cotisations des employeurs."
   },
   {
    "terme": "Loi canadienne sur la santé",
    "definition": "La loi fédérale qui fixe les principes à respecter pour recevoir le plein transfert, dont l’accessibilité et l’universalité."
   }
  ],
  "motsCles": "Impôts, budget, Ottawa, transfert, milliards, dépenses, FSS",
  "contentType": "organisation",
  "lastReviewed": "2026-12-25",
  "reviewFrequency": "trimestrielle",
  "sources": [
   "finances-sante",
   "regimes"
  ]
 },
 {
  "id": "remuneration",
  "numero": "5.5",
  "ligne": "organisation",
  "titre": "Rémunération",
  "carte": {
   "x": 700,
   "y": 370,
   "etiquette": "h"
  },
  "question": "Comment les professionnels sont-ils payés ?",
  "definition": "Les façons de payer les personnes qui soignent : à l’acte, à l’heure, par patient suivi ou à salaire.",
  "role": "Le mode de paiement influence l’organisation du travail : le nombre de visites, leur durée et le suivi des patients.",
  "alerte": "En évolution. Une entente conclue en décembre 2025 prévoit un nouveau mode pour les médecins de famille : 50 % selon les patients suivis, 30 % à l’acte et 20 % à l’heure. Prévue pour juin 2026, son application n’était pas confirmée dans les sources consultées.",
  "schema": {
   "type": "tableau",
   "titre": "Quatre façons de payer",
   "colonnes": [
    "Mode",
    "Ce qui est payé",
    "Exemple"
   ],
   "lignes": [
    [
     "À l’acte",
     "Chaque service rendu",
     "Le mode principal des médecins"
    ],
    [
     "Par capitation",
     "Chaque patient suivi",
     "Prévue pour les médecins de famille"
    ],
    [
     "Au taux horaire",
     "Le temps travaillé",
     "Certaines gardes et certains milieux"
    ],
    [
     "À salaire",
     "Un poste",
     "Personnel infirmier, psychologues et travailleurs sociaux du réseau"
    ]
   ]
  },
  "corps": "Une visite courte et une visite longue ne sont pas payées de la même façon, ce qui pèse sur l’organisation d’une clinique.",
  "esprit": "Écouter prend du temps. Un mode qui valorise le suivi peut faciliter les consultations en santé mentale, qui sont souvent plus longues.",
  "intervenants": [
   [
    "RAMQ",
    "Paie les médecins du régime public"
   ],
   [
    "FMOQ et FMSQ",
    "Négocient pour les médecins de famille et les spécialistes"
   ],
   [
    "Santé Québec",
    "Emploie et paie le personnel du réseau"
   ],
   [
    "Conseil du trésor",
    "Encadre les négociations"
   ]
  ],
  "exemple": "Avec le paiement à l’acte, dix visites rapportent plus que cinq. Avec la capitation, suivre un patient toute l’année compte, même s’il vient peu.",
  "confondre": [
   [
    "Médecin",
    "Le plus souvent travailleur autonome, payé par la RAMQ."
   ],
   [
    "Infirmière du réseau",
    "Salariée d’un établissement public."
   ]
  ],
  "notions": [
   {
    "terme": "Paiement à l’acte",
    "definition": "Un tarif pour chaque service rendu."
   },
   {
    "terme": "Capitation",
    "definition": "Un montant pour chaque patient suivi, peu importe le nombre de visites."
   }
  ],
  "motsCles": "Salaire, médecin, acte, capitation, FMOQ, FMSQ, loi 2, entente",
  "contentType": "organisation",
  "lastReviewed": "2026-12-25",
  "reviewFrequency": "trimestrielle",
  "sources": [
   "partenaires",
   "fmoq-entente",
   "sq-role"
  ]
 },
 {
  "id": "public-prive",
  "numero": "5.6",
  "ligne": "organisation",
  "titre": "Public et privé",
  "carte": {
   "x": 860,
   "y": 370,
   "etiquette": "h"
  },
  "question": "Le privé, est-ce toujours payant ? Le public, toujours gratuit ?",
  "definition": "Deux questions différentes : qui offre le service, et qui le paie.",
  "role": "Un service peut être offert par une entreprise privée et payé par l’État. Un service public peut aussi comporter des frais. Il faut poser les deux questions.",
  "schema": {
   "type": "tableau",
   "titre": "Qui offre, qui paie ?",
   "colonnes": [
    "Situation",
    "Qui offre",
    "Qui paie"
   ],
   "lignes": [
    [
     "Médecin de GMF",
     "Clinique le plus souvent privée",
     "RAMQ"
    ],
    [
     "Chirurgie à l’hôpital",
     "Réseau public",
     "Régime public"
    ],
    [
     "Médecin non participant",
     "Privé",
     "Le patient"
    ],
    [
     "Psychologue au privé",
     "Privé",
     "Le patient ou son assurance"
    ],
    [
     "Transport en ambulance",
     "Service public",
     "En partie l’usager"
    ]
   ],
   "note": "La page Repères présente d’autres situations, une à une."
  },
  "corps": "Physiothérapie, imagerie, chirurgie : les mêmes gestes existent dans les deux univers, avec des règles différentes.",
  "esprit": "La psychothérapie est l’exemple le plus frappant : gratuite en CLSC, mais avec une attente possible, ou payante au privé.",
  "intervenants": [
   [
    "Médecins participants",
    "Payés par la RAMQ"
   ],
   [
    "Médecins non participants",
    "Payés par le patient, avec une autorisation de Santé Québec"
   ],
   [
    "Assureurs privés",
    "Remboursent selon le contrat"
   ],
   [
    "Établissements privés conventionnés",
    "Privés, mais financés par l’État"
   ]
  ],
  "exemple": "Vous voyez votre médecin dans une clinique qui lui appartient. L’immeuble est privé, mais vous présentez votre carte et ne payez rien.",
  "confondre": [
   [
    "Clinique privée",
    "Peut accepter la carte d’assurance maladie si ses médecins participent au régime."
   ],
   [
    "Médecin non participant",
    "Hors du régime : vous payez tout."
   ]
  ],
  "notions": [
   {
    "terme": "Médecin non participant",
    "definition": "Un médecin qui pratique hors du régime public. Le patient paie et la RAMQ ne rembourse pas."
   },
   {
    "terme": "Établissement conventionné",
    "definition": "Un établissement privé financé par l’État grâce à une convention."
   }
  ],
  "motsCles": "Gratuit, payant, clinique privée, non participant, assurance, frais",
  "contentType": "organisation",
  "lastReviewed": "2026-12-25",
  "reviewFrequency": "trimestrielle",
  "sources": [
   "non-participant",
   "structure",
   "frais-accessoires",
   "ambulance"
  ]
 }
];
