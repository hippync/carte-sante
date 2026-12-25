/* Ligne 6, Grands enjeux : six stations. Après le signe =, tout est du JSON valide. */
(window.CARTE ??= {}).stations6 = [
 {
  "id": "vieillissement",
  "numero": "6.1",
  "ligne": "enjeux",
  "titre": "Vieillissement",
  "carte": {
   "x": 1240,
   "y": 920,
   "etiquette": "b"
  },
  "question": "Que change une population plus âgée ?",
  "definition": "La hausse de la part des personnes de 65 ans et plus, qui transforme les besoins de santé.",
  "role": "On vit plus longtemps, ce qui est une bonne nouvelle. Les besoins se déplacent vers les maladies chroniques, le domicile et le soutien aux proches.",
  "schema": {
   "type": "barres",
   "titre": "La part des 65 ans et plus au Québec",
   "sous": "Institut de la statistique du Québec. Les valeurs de 2031 et 2071 sont des projections, mises à jour en juillet 2026.",
   "lignes": [
    {
     "nom": "2021",
     "valeur": 20,
     "affiche": "20 %"
    },
    {
     "nom": "2031",
     "valeur": 25,
     "affiche": "25 %"
    },
    {
     "nom": "2071",
     "valeur": 27,
     "affiche": "27 %"
    }
   ]
  },
  "corps": "Arthrose, cœur, mémoire, chutes : plusieurs problèmes à la fois demandent un suivi coordonné.",
  "esprit": "La dépression n’est pas une conséquence normale de l’âge. L’isolement et le deuil pèsent, et des traitements existent à tout âge.",
  "intervenants": [
   [
    "Première ligne",
    "Suit les maladies chroniques"
   ],
   [
    "Soutien à domicile",
    "Permet de rester chez soi"
   ],
   [
    "Proches aidants",
    "Assurent une grande partie de l’aide"
   ],
   [
    "Municipalités",
    "Aménagent des milieux de vie accessibles"
   ]
  ],
  "exemple": "À 78 ans, Fernand voit un cardiologue, un médecin de famille et une physiothérapeute. Quelqu’un doit relier tous ces avis : c’est le rôle de la première ligne.",
  "confondre": [
   [
    "Vieillir",
    "Un processus normal."
   ],
   [
    "Perdre son autonomie",
    "Une situation que l’on peut souvent retarder ou compenser."
   ]
  ],
  "notions": [
   {
    "terme": "Gériatrie",
    "definition": "La spécialité médicale des personnes âgées."
   },
   {
    "terme": "Trouble neurocognitif",
    "definition": "Une atteinte de la mémoire ou du raisonnement, comme la maladie d’Alzheimer."
   }
  ],
  "motsCles": "Aînés, 65 ans, démographie, alzheimer, retraite, isolement",
  "contentType": "concept",
  "lastReviewed": "2026-12-25",
  "reviewFrequency": "annuelle",
  "sources": [
   "isq",
   "soutien-domicile"
  ]
 },
 {
  "id": "main-doeuvre",
  "numero": "6.2",
  "ligne": "enjeux",
  "titre": "Main-d’œuvre",
  "carte": {
   "x": 1450,
   "y": 920,
   "etiquette": "b"
  },
  "question": "Pourquoi manque-t-on de personnel ?",
  "definition": "L’écart entre les besoins de soins et le nombre de personnes formées, disponibles et prêtes à rester.",
  "role": "Sans personnel, un lit, un appareil ou un budget ne soigne personne. C’est le goulot de presque tous les autres enjeux.",
  "schema": {
   "type": "etapes",
   "titre": "La fin graduelle des agences privées",
   "sous": "Dates limites pour que les établissements cessent d’y recourir, sauf exceptions.",
   "etapes": [
    [
     "1er avril 2025",
     "Montréal, Laval, Capitale-Nationale, Chaudière-Appalaches, Montérégie"
    ],
    [
     "19 octobre 2025",
     "Estrie, Lanaudière, Laurentides, Mauricie-et-Centre-du-Québec, Saguenay–Lac-Saint-Jean"
    ],
    [
     "18 octobre 2026",
     "Abitibi-Témiscamingue, Bas-Saint-Laurent, Côte-Nord, Gaspésie–Îles-de-la-Madeleine, Nord-du-Québec, Nunavik, Outaouais"
    ]
   ]
  },
  "corps": "Moins de personnel au bloc ou à l’urgence, c’est plus d’attente et des lits fermés.",
  "esprit": "Le réseau public peine à garder ses psychologues. Le personnel vit aussi de l’épuisement : prendre soin des soignants fait partie de la solution.",
  "intervenants": [
   [
    "Santé Québec",
    "Embauche et répartit le personnel"
   ],
   [
    "Universités, cégeps et centres de formation",
    "Forment la relève"
   ],
   [
    "Ordres professionnels",
    "Délivrent les permis"
   ],
   [
    "Syndicats",
    "Négocient les conditions de travail"
   ]
  ],
  "exemple": "Un hôpital a dix salles d’opération et du personnel pour sept. Trois restent fermées, et la liste d’attente s’allonge.",
  "confondre": [
   [
    "Pénurie",
    "Il manque de personnes formées."
   ],
   [
    "Rétention",
    "Les personnes formées partent ou réduisent leurs heures."
   ]
  ],
  "notions": [
   {
    "terme": "Main-d’œuvre indépendante",
    "definition": "Le personnel d’agences privées engagé pour combler des quarts de travail."
   },
   {
    "terme": "Ordre professionnel",
    "definition": "L’organisme qui protège le public en encadrant une profession."
   }
  ],
  "motsCles": "Pénurie, infirmière, agence, épuisement, temps supplémentaire, recrutement",
  "contentType": "organisation",
  "lastReviewed": "2026-12-25",
  "reviewFrequency": "trimestrielle",
  "sources": [
   "agences",
   "ressources-humaines"
  ]
 },
 {
  "id": "acces",
  "numero": "6.3",
  "ligne": "enjeux",
  "titre": "Accès et attente",
  "carte": {
   "x": 1620,
   "y": 450,
   "etiquette": "ag"
  },
  "question": "Pourquoi attend-on, et pour quoi au juste ?",
  "definition": "Le temps et les obstacles entre un besoin de soins et le service reçu.",
  "role": "L’attente n’est pas une file unique. Elle se forme à plusieurs endroits, et un blocage à un bout ralentit tout le reste.",
  "schema": {
   "type": "etapes",
   "titre": "Comment un blocage se propage",
   "sous": "Un exemple simplifié.",
   "etapes": [
    [
     "Pas de place en CHSLD ou à domicile",
     "Une personne prête à sortir reste à l’hôpital"
    ],
    [
     "Pas de lit libre",
     "Un patient de l’urgence attend sur une civière"
    ],
    [
     "Pas de civière",
     "Les ambulances et la salle d’attente se remplissent"
    ],
    [
     "Pas de rendez-vous en clinique",
     "Des cas non urgents arrivent à l’urgence"
    ]
   ]
  },
  "corps": "Urgence, chirurgie, imagerie, spécialistes : chaque liste a ses priorités et ses délais.",
  "esprit": "En santé mentale, l’attente est moins visible, mais elle a des conséquences. Le CLSC et le 811 peuvent offrir du soutien en attendant une thérapie.",
  "intervenants": [
   [
    "Ministère",
    "Publie les cibles et les indicateurs"
   ],
   [
    "Santé Québec",
    "Gère les listes"
   ],
   [
    "Professionnels",
    "Fixent les priorités cliniques"
   ],
   [
    "Vous",
    "Signalez tout changement de votre état"
   ]
  ],
  "exemple": "Environ une personne sur deux qui se présente à l’urgence n’a pas un problème urgent, souvent parce qu’elle n’a pas trouvé d’autre porte.",
  "confondre": [
   [
    "Délai",
    "Le temps écoulé."
   ],
   [
    "Priorité",
    "L’ordre établi selon la gravité. Un délai court pour l’un peut être trop long pour l’autre."
   ]
  ],
  "notions": [
   {
    "terme": "Tableau de bord",
    "definition": "La page publique qui montre l’évolution des listes d’attente et des urgences."
   },
   {
    "terme": "Télésanté",
    "definition": "Une consultation à distance, par téléphone ou par vidéo, quand un examen sur place n’est pas nécessaire."
   }
  ],
  "motsCles": "Liste d’attente, délai, civière, engorgement, télésanté, indicateur",
  "contentType": "organisation",
  "lastReviewed": "2026-12-25",
  "reviewFrequency": "trimestrielle",
  "sources": [
   "quand-urgence",
   "acces-specialises",
   "situation-urgences",
   "telesante"
  ]
 },
 {
  "id": "ia",
  "numero": "6.4",
  "ligne": "enjeux",
  "titre": "IA et données",
  "carte": {
   "x": 1620,
   "y": 330,
   "etiquette": "g"
  },
  "question": "Que change l’intelligence artificielle dans les soins ?",
  "definition": "L’usage de données et d’algorithmes pour aider à soigner, à organiser les services et à faire de la recherche.",
  "role": "Ces outils peuvent faire gagner du temps et repérer des signes. Ils se trompent aussi. La décision et la responsabilité restent humaines.",
  "schema": {
   "type": "colonnes",
   "titre": "Promesses et précautions",
   "sous": "Les deux vont ensemble.",
   "colonnes": [
    {
     "titre": "Ce qui peut aider",
     "lignes": [
      [
       "Prise de notes",
       "Un outil résume la consultation, le médecin relit"
      ],
      [
       "Lecture d’images",
       "Une aide au repérage"
      ],
      [
       "Planification",
       "Prévoir l’affluence"
      ]
     ]
    },
    {
     "titre": "Ce qui se surveille",
     "lignes": [
      [
       "Confidentialité",
       "Outils certifiés et lois sur les renseignements de santé"
      ],
      [
       "Erreurs et biais",
       "Validation par un professionnel"
      ],
      [
       "Consentement",
       "Vous pouvez poser des questions et refuser"
      ]
     ]
    }
   ]
  },
  "corps": "L’analyse assistée d’images ou de tracés cardiaques est un des usages les plus étudiés.",
  "esprit": "Un robot conversationnel peut informer, mais il ne remplace pas une thérapie ni une ligne de crise. En détresse, parlez à une personne : 811, option 2, ou 1 866 APPELLE.",
  "intervenants": [
   [
    "Santé Québec",
    "Certifie des outils et déploie le dossier numérique"
   ],
   [
    "Professionnels",
    "Vérifient tout ce que l’outil produit"
   ],
   [
    "Commission d’accès à l’information",
    "Veille à la protection des renseignements"
   ],
   [
    "Équipes de recherche",
    "Développent et évaluent"
   ]
  ],
  "exemple": "Votre médecin demande si un outil peut transcrire la rencontre. Vous pouvez demander où vont les données, et dire non.",
  "confondre": [
   [
    "Outil d’aide",
    "Suggère ou résume."
   ],
   [
    "Professionnel",
    "Décide et porte la responsabilité."
   ]
  ],
  "notions": [
   {
    "terme": "Scribe IA",
    "definition": "Un outil qui transcrit et résume une consultation. Le professionnel doit valider le texte."
   },
   {
    "terme": "Loi sur les renseignements de santé",
    "definition": "La loi québécoise (LRSSS) qui encadre l’accès, l’usage et la protection de vos données de santé."
   }
  ],
  "motsCles": "Intelligence artificielle, algorithme, scribe, données, confidentialité, numérique",
  "contentType": "organisation",
  "lastReviewed": "2026-12-25",
  "reviewFrequency": "trimestrielle",
  "sources": [
   "ia-transcription",
   "lrsss",
   "transformation-numerique",
   "centre-recherche"
  ]
 },
 {
  "id": "medicaments",
  "numero": "6.5",
  "ligne": "enjeux",
  "titre": "Médicaments",
  "carte": {
   "x": 1450,
   "y": 230,
   "etiquette": "h"
  },
  "question": "Comment un nouveau médicament arrive-t-il jusqu’à vous ?",
  "definition": "Le parcours d’un traitement, de son autorisation à son remboursement.",
  "role": "Chaque étape répond à une question différente : est-il sûr et efficace ? Vaut-il son prix ? Qui y aura droit ?",
  "schema": {
   "type": "etapes",
   "titre": "De la recherche à la pharmacie",
   "sous": "Un médicament peut être autorisé au Canada sans être remboursé au Québec.",
   "etapes": [
    [
     "Santé Canada",
     "Autorise la vente après avoir examiné la sécurité, l’efficacité et la qualité"
    ],
    [
     "INESSS",
     "Évalue la valeur du traitement et fait une recommandation"
    ],
    [
     "Ministre",
     "Décide de l’inscrire ou non sur la liste"
    ],
    [
     "RAMQ et assureurs",
     "Remboursent selon les règles"
    ],
    [
     "Pharmacie",
     "Vérifie, conseille et remet le médicament"
    ]
   ]
  },
  "corps": "Cancer, diabète, maladies rares : les nouveaux traitements sont parfois très efficaces, et parfois très coûteux.",
  "esprit": "Les antidépresseurs et les antipsychotiques suivent le même parcours. Trouver le bon demande souvent des ajustements, à faire avec un professionnel.",
  "intervenants": [
   [
    "Santé Canada",
    "Autorise"
   ],
   [
    "INESSS",
    "Évalue"
   ],
   [
    "RAMQ",
    "Rembourse"
   ],
   [
    "Pharmaciens",
    "Conseillent et surveillent les interactions"
   ]
  ],
  "exemple": "Votre ordonnance porte le nom d’une marque, et la pharmacie remet un générique. L’ingrédient actif est le même et le prix est plus bas.",
  "confondre": [
   [
    "Générique",
    "Même ingrédient actif que la marque d’origine."
   ],
   [
    "Biosimilaire",
    "Très semblable à un médicament biologique d’origine, sans être identique."
   ]
  ],
  "notions": [
   {
    "terme": "INESSS",
    "definition": "Institut national d’excellence en santé et en services sociaux : il évalue médicaments, technologies et pratiques."
   },
   {
    "terme": "Liste des médicaments",
    "definition": "La liste des produits couverts par le régime public."
   },
   {
    "terme": "Médicament d’exception",
    "definition": "Un médicament remboursé seulement dans certaines situations."
   }
  ],
  "motsCles": "Générique, biosimilaire, prix, INESSS, Santé Canada, ordonnance, innovation",
  "contentType": "organisation",
  "lastReviewed": "2026-12-25",
  "reviewFrequency": "trimestrielle",
  "sources": [
   "inesss",
   "ramq-medicaments",
   "biosimilaires"
  ]
 },
 {
  "id": "inegalites",
  "numero": "6.6",
  "ligne": "enjeux",
  "titre": "Inégalités",
  "carte": {
   "x": 1240,
   "y": 230,
   "etiquette": "h"
  },
  "question": "Pourquoi la santé dépend-elle aussi de l’adresse et du revenu ?",
  "definition": "Des écarts de santé évitables entre groupes et entre régions, liés aux conditions de vie.",
  "role": "Le système soigne tout le monde, mais les risques ne sont pas répartis également. Réduire ces écarts demande d’agir aussi hors des hôpitaux.",
  "schema": {
   "type": "barres",
   "titre": "Espérance de vie des hommes, selon les conditions de vie",
   "sous": "Québec. Donnée rapportée par le ministère à partir de travaux en santé publique.",
   "lignes": [
    {
     "nom": "Milieu très défavorisé",
     "valeur": 75.3,
     "affiche": "75,3 ans"
    },
    {
     "nom": "Milieu très favorisé",
     "valeur": 83.9,
     "affiche": "83,9 ans"
    }
   ],
   "note": "Un écart de 8,6 ans."
  },
  "corps": "Logement insalubre, travail pénible, distance d’un hôpital : tout cela use la santé.",
  "esprit": "La précarité, la discrimination et l’isolement augmentent la détresse. La détresse rend aussi plus difficile l’accès aux soins.",
  "intervenants": [
   [
    "Santé publique",
    "Mesure les écarts et propose des actions"
   ],
   [
    "Organismes communautaires",
    "Rejoignent les personnes éloignées du réseau"
   ],
   [
    "Établissements autochtones et nordiques",
    "Autonomes au Nunavik et en territoire cri"
   ],
   [
    "Municipalités et ministères",
    "Agissent sur le logement, le revenu et le transport"
   ]
  ],
  "exemple": "À Montréal, un spécialiste peut être à vingt minutes de métro. Pour une famille du Nunavik, la même consultation peut demander un vol et plusieurs jours d’absence.",
  "confondre": [
   [
    "Égalité",
    "Offrir la même chose à tous."
   ],
   [
    "Équité",
    "Adapter l’aide pour que chacun ait une vraie chance d’être en santé."
   ]
  ],
  "notions": [
   {
    "terme": "Inégalités sociales de santé",
    "definition": "Des écarts de santé liés au revenu, à la scolarité ou au milieu de vie."
   },
   {
    "terme": "Équité",
    "definition": "Donner plus d’appui à ceux qui partent de plus loin."
   }
  ],
  "motsCles": "Pauvreté, régions, Nunavik, Premières Nations, Inuits, équité, logement, revenu",
  "contentType": "concept",
  "lastReviewed": "2026-12-25",
  "reviewFrequency": "annuelle",
  "sources": [
   "inegalites-msss",
   "sante-publique",
   "structure"
  ]
 }
];
