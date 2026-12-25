/* Ligne 3, Hôpital et spécialités : six stations. Après le signe =, tout est du JSON valide. */
(window.CARTE ??= {}).stations3 = [
 {
  "id": "urgence",
  "numero": "3.1",
  "ligne": "hopital",
  "titre": "Urgence et triage",
  "carte": {
   "x": 1490,
   "y": 450,
   "etiquette": "b"
  },
  "question": "Pourquoi quelqu’un arrivé après vous passe-t-il avant ?",
  "definition": "Le service de l’hôpital qui reçoit les situations graves, physiques ou mentales, qui ne peuvent pas attendre.",
  "role": "L’urgence traite d’abord les personnes les plus en danger. C’est la gravité, et non l’heure d’arrivée, qui décide de l’ordre.",
  "schema": {
   "type": "etapes",
   "titre": "Comment se passe une visite",
   "sous": "Le triage suit l’Échelle canadienne de triage et de gravité, en cinq niveaux.",
   "etapes": [
    [
     "Arriver",
     "Par ses propres moyens ou en ambulance, après un appel au 911"
    ],
    [
     "Être trié",
     "Une infirmière ou un infirmier évalue la gravité, de 1 (réanimation) à 5 (non urgent)"
    ],
    [
     "Attendre",
     "La priorité peut changer si votre état change : signalez-le"
    ],
    [
     "Être vu",
     "Examen, traitement, puis retour à la maison, hospitalisation ou redirection"
    ]
   ]
  },
  "corps": "Douleur à la poitrine, difficulté à respirer, visage affaissé ou faiblesse soudaine d’un bras : composez le 911.",
  "esprit": "Une crise où la personne est en danger ou met quelqu’un en danger est une urgence au même titre qu’une blessure grave. Composez le 911.",
  "intervenants": [
   [
    "Répartition 911",
    "Évalue l’appel et envoie l’ambulance selon la priorité"
   ],
   [
    "Paramédics",
    "Donnent les premiers soins et assurent le transport"
   ],
   [
    "Personnel infirmier du triage",
    "Fixe la priorité"
   ],
   [
    "Médecins d’urgence et psychiatrie",
    "Évaluent et traitent"
   ]
  ],
  "exemple": "Vous attendez avec une entorse. Une personne arrive en ambulance avec des signes d’AVC et passe tout de suite : chaque minute compte pour elle.",
  "confondre": [
   [
    "Urgent",
    "La vie, un organe ou la sécurité est en jeu."
   ],
   [
    "Inconfortable",
    "Pénible mais stable. Le 811, la pharmacie ou une clinique sont souvent plus rapides."
   ]
  ],
  "notions": [
   {
    "terme": "Triage",
    "definition": "Le classement des patients selon la gravité, de 1 à 5."
   },
   {
    "terme": "Ambulance",
    "definition": "Non gratuite : 125 $ plus 1,75 $ par kilomètre pour une personne résidant au Canada, avec des exceptions, notamment à 65 ans et plus sous conditions."
   },
   {
    "terme": "Salle d’attente et civière",
    "definition": "Deux parcours distincts à l’urgence : les délais publiés les mesurent séparément."
   }
  ],
  "motsCles": "911, ambulance, crise, AVC, attente, civière, priorité, danger",
  "contentType": "orientation",
  "lastReviewed": "2026-12-25",
  "reviewFrequency": "mensuelle",
  "sources": [
   "quand-urgence",
   "urgence-sq",
   "situation-urgences",
   "ambulance",
   "priorite-appels"
  ]
 },
 {
  "id": "specialistes",
  "numero": "3.2",
  "ligne": "hopital",
  "titre": "Médecins spécialistes",
  "carte": {
   "x": 1290,
   "y": 450,
   "etiquette": "h"
  },
  "question": "Comment obtient-on un rendez-vous avec un spécialiste ?",
  "definition": "Des médecins formés dans un domaine précis : cœur, peau, os, cerveau, santé mentale et bien d’autres.",
  "role": "Ils donnent un avis ou un traitement que la première ligne ne peut pas offrir, puis renvoient le suivi vers elle quand c’est possible.",
  "schema": {
   "type": "etapes",
   "titre": "Le chemin d’une demande de consultation",
   "sous": "Dans le réseau public.",
   "etapes": [
    [
     "Consulter",
     "Un médecin de famille ou une IPS évalue le besoin"
    ],
    [
     "Faire la demande",
     "Elle part au centre de répartition des demandes de services (CRDS) de la région"
    ],
    [
     "Classer",
     "Une priorité est donnée selon la condition clinique"
    ],
    [
     "Voir le spécialiste",
     "Puis le suivi revient, si possible, à la première ligne"
    ]
   ]
  },
  "corps": "Orthopédie, cardiologie, dermatologie, gynécologie : de nombreuses spécialités, chacune avec ses délais.",
  "esprit": "La psychiatrie est une spécialité médicale couverte par la RAMQ, et elle passe par le même mécanisme de demande.",
  "intervenants": [
   [
    "Professionnel qui dirige",
    "Médecin de famille, IPS ou autre professionnel autorisé"
   ],
   [
    "CRDS",
    "Reçoit et répartit les nouvelles demandes"
   ],
   [
    "Spécialiste",
    "Évalue, traite, conseille"
   ]
  ],
  "exemple": "Un grain de beauté inquiète votre médecin. La demande part au CRDS avec une priorité élevée, et vous recevez un appel pour un rendez-vous en dermatologie.",
  "confondre": [
   [
    "Psychiatre",
    "Médecin spécialiste. Peut prescrire. Couvert par la RAMQ."
   ],
   [
    "Psychologue",
    "Professionnel de la psychothérapie. Gratuit dans le réseau public, payant au privé."
   ],
   [
    "Psychothérapeute",
    "Titre réservé aux personnes qui détiennent un permis."
   ]
  ],
  "notions": [
   {
    "terme": "CRDS",
    "definition": "Centre de répartition des demandes de services : le guichet régional des nouvelles consultations spécialisées."
   },
   {
    "terme": "Référence",
    "definition": "La demande d’un professionnel pour qu’un collègue spécialisé vous voie."
   },
   {
    "terme": "Psychiatre",
    "definition": "Un médecin spécialiste de la santé mentale."
   }
  ],
  "motsCles": "Référence, CRDS, dermatologue, psychiatre, orthopédiste, cardiologue, consultation",
  "contentType": "organisation",
  "lastReviewed": "2026-12-25",
  "reviewFrequency": "trimestrielle",
  "sources": [
   "apss",
   "partenaires",
   "soins-mentale"
  ]
 },
 {
  "id": "imagerie",
  "numero": "3.3",
  "ligne": "hopital",
  "titre": "Imagerie et laboratoires",
  "carte": {
   "x": 1090,
   "y": 450,
   "etiquette": "h"
  },
  "question": "À quoi servent les examens, et qui les paie ?",
  "definition": "Les prises de sang, radiographies, échographies, scanners et autres examens qui aident à comprendre un problème.",
  "role": "Un examen éclaire une décision. Il ne remplace pas l’évaluation d’un professionnel, et plus d’examens ne veut pas toujours dire de meilleurs soins.",
  "schema": {
   "type": "etapes",
   "titre": "De la demande au résultat",
   "sous": "Un examen commence par une question, pas par une machine.",
   "etapes": [
    [
     "Prescrire",
     "Un professionnel autorisé demande l’examen"
    ],
    [
     "Prendre rendez-vous",
     "À l’hôpital, au CLSC, au point de service local ou en clinique"
    ],
    [
     "Analyser",
     "Un laboratoire ou un radiologiste produit le rapport"
    ],
    [
     "Expliquer",
     "Le professionnel qui a prescrit vous dit ce que le résultat signifie"
    ]
   ],
   "note": "Vos résultats apparaissent aussi dans le Carnet santé Québec."
  },
  "corps": "Une radiographie montre l’os. L’échographie et la résonance magnétique montrent mieux les tissus mous.",
  "esprit": "Aucune prise de sang ne diagnostique une dépression. Des analyses servent plutôt à écarter une cause physique, comme un problème de thyroïde.",
  "intervenants": [
   [
    "Professionnel qui prescrit",
    "Pose la question et explique la réponse"
   ],
   [
    "Technologues",
    "Font les prélèvements et les images"
   ],
   [
    "Radiologistes et biochimistes",
    "Interprètent les résultats"
   ]
  ],
  "exemple": "Votre médecin demande une résonance magnétique. À l’hôpital, elle est couverte, mais il y a un délai. En clinique privée, elle est plus rapide, mais en général à vos frais ou à ceux de votre assurance.",
  "confondre": [
   [
    "À l’hôpital",
    "Examen prescrit et couvert par le régime public."
   ],
   [
    "En clinique privée",
    "La couverture dépend du type d’examen. Demandez le prix avant."
   ]
  ],
  "notions": [
   {
    "terme": "Radiologiste",
    "definition": "Le médecin spécialiste qui interprète les images médicales."
   },
   {
    "terme": "Frais accessoires",
    "definition": "Des frais ajoutés à un service couvert. Ils sont interdits, sauf rares exceptions."
   }
  ],
  "motsCles": "Prise de sang, radiographie, IRM, scan, échographie, résultat, laboratoire, résonance",
  "contentType": "organisation",
  "lastReviewed": "2026-12-25",
  "reviewFrequency": "trimestrielle",
  "sources": [
   "carnet",
   "frais-accessoires",
   "point-service",
   "ramq-services"
  ]
 },
 {
  "id": "chirurgie",
  "numero": "3.4",
  "ligne": "hopital",
  "titre": "Chirurgie",
  "carte": {
   "x": 960,
   "y": 560,
   "etiquette": "d"
  },
  "question": "Que se passe-t-il entre « il faut opérer » et l’opération ?",
  "definition": "Les interventions faites au bloc opératoire, d’un geste d’une heure à une opération majeure.",
  "role": "Opérer n’est qu’une option parmi d’autres. La décision se prend avec vous, après avoir pesé les bénéfices, les risques et les solutions de rechange.",
  "schema": {
   "type": "etapes",
   "titre": "Avant, pendant, après",
   "sous": "Le geste au bloc n’est qu’une partie du parcours.",
   "etapes": [
    [
     "Décider",
     "Comprendre l’intervention et donner son consentement"
    ],
    [
     "Attendre",
     "La liste tient compte de la priorité clinique"
    ],
    [
     "Se préparer",
     "Examens, médicaments à ajuster, retour à la maison à organiser"
    ],
    [
     "Être opéré",
     "Chirurgie d’un jour ou avec hospitalisation"
    ],
    [
     "Récupérer",
     "Suivi, douleur, réadaptation"
    ]
   ]
  },
  "corps": "Cataracte, hanche, genou, vésicule : beaucoup d’interventions se font maintenant en un seul jour.",
  "esprit": "L’attente et la convalescence pèsent sur le moral. En parler à l’équipe avant l’opération aide à prévoir du soutien.",
  "intervenants": [
   [
    "Chirurgien",
    "Propose, explique et opère"
   ],
   [
    "Anesthésiologiste",
    "Endort et surveille"
   ],
   [
    "Personnel infirmier",
    "Prépare, assiste et suit"
   ],
   [
    "Réadaptation",
    "Aide à retrouver ses capacités"
   ]
  ],
  "exemple": "Avant l’opération de sa hanche, Louise prépare son logement et fait des exercices avec une physiothérapeute. Elle rentre plus vite chez elle.",
  "confondre": [
   [
    "Chirurgie d’un jour",
    "Vous rentrez le jour même."
   ],
   [
    "Hospitalisation",
    "Vous restez au moins une nuit."
   ],
   [
    "Centre médical spécialisé",
    "Une clinique privée qui peut opérer, parfois pour le réseau public."
   ]
  ],
  "notions": [
   {
    "terme": "Priorité clinique",
    "definition": "Le degré d’urgence qui détermine la place sur une liste d’attente."
   },
   {
    "terme": "Chirurgie d’un jour",
    "definition": "Une opération sans nuit à l’hôpital."
   }
  ],
  "motsCles": "Opération, bloc opératoire, genou, hanche, cataracte, anesthésie, liste d’attente",
  "contentType": "organisation",
  "lastReviewed": "2026-12-25",
  "reviewFrequency": "trimestrielle",
  "sources": [
   "acces-specialises",
   "plaintes"
  ]
 },
 {
  "id": "hospitalisation",
  "numero": "3.5",
  "ligne": "hopital",
  "titre": "Hospitalisation",
  "carte": {
   "x": 1040,
   "y": 680,
   "etiquette": "hd"
  },
  "question": "Que se passe-t-il quand on doit rester à l’hôpital ?",
  "definition": "Un séjour pour recevoir des soins et une surveillance que l’on ne peut pas avoir autrement.",
  "role": "L’équipe stabilise, traite et prépare la suite. Le départ se planifie dès les premiers jours pour éviter les retours à l’urgence.",
  "schema": {
   "type": "chemins",
   "titre": "Trois façons d’être hospitalisé",
   "sous": "Le lieu change, la surveillance reste.",
   "depart": [
    "Admission",
    "Par l’urgence ou sur rendez-vous"
   ],
   "voies": [
    [
     "Unité de soins physiques",
     "Médecine, chirurgie, maternité, pédiatrie"
    ],
    [
     "Unité de psychiatrie",
     "Pour une crise ou un trouble qui demande une présence constante"
    ],
    [
     "À domicile",
     "Suivi à distance jour et nuit, dans les hôpitaux qui l’offrent"
    ]
   ],
   "arrivee": [
    "Congé",
    "Avec un plan : suivi, médicaments, services à la maison"
   ]
  },
  "corps": "Infection grave, chirurgie, accouchement, insuffisance cardiaque : la surveillance est continue.",
  "esprit": "Une hospitalisation en psychiatrie est le plus souvent volontaire. Le congé devrait prévoir un suivi rapide dans la communauté.",
  "intervenants": [
   [
    "Médecins et résidents",
    "Dirigent le traitement"
   ],
   [
    "Personnel infirmier et préposés",
    "Soignent et accompagnent jour et nuit"
   ],
   [
    "Travail social",
    "Prépare le retour à la maison"
   ],
   [
    "Proches",
    "Informent, soutiennent, prennent parfois le relais"
   ]
  ],
  "exemple": "Admis pour une pneumonie, M. Tremblay rentre chez lui après deux jours avec des appareils connectés. Une équipe infirmière le suit à distance.",
  "confondre": [
   [
    "Hospitalisation",
    "Soins actifs, pour une durée limitée."
   ],
   [
    "Hébergement",
    "Milieu de vie avec des soins, à long terme."
   ]
  ],
  "notions": [
   {
    "terme": "Congé",
    "definition": "L’autorisation de quitter l’hôpital, avec un plan de suivi."
   },
   {
    "terme": "Hospitalisation à domicile",
    "definition": "Rester chez soi en étant suivi comme à l’hôpital, si l’état est stable."
   }
  ],
  "motsCles": "Séjour, chambre, congé, psychiatrie, accouchement, admission",
  "contentType": "organisation",
  "lastReviewed": "2026-12-25",
  "reviewFrequency": "trimestrielle",
  "sources": [
   "hospit-domicile",
   "missions",
   "garde"
  ]
 },
 {
  "id": "recherche",
  "numero": "3.6",
  "ligne": "hopital",
  "titre": "Recherche et enseignement",
  "carte": {
   "x": 1230,
   "y": 680,
   "etiquette": "b"
  },
  "question": "Pourquoi y a-t-il des étudiants et des chercheurs à l’hôpital ?",
  "definition": "La mission universitaire du réseau : former la relève et améliorer les soins par la recherche.",
  "role": "Les centres universitaires soignent, enseignent et font de la recherche en même temps. Les résultats changent ensuite les pratiques partout.",
  "schema": {
   "type": "etapes",
   "titre": "D’une question à un nouveau soin",
   "sous": "Le parcours peut prendre des années.",
   "etapes": [
    [
     "Poser une question",
     "À partir d’un problème vu auprès des patients"
    ],
    [
     "Faire approuver",
     "Un comité d’éthique évalue le projet"
    ],
    [
     "Tester",
     "Avec des volontaires informés, qui peuvent se retirer"
    ],
    [
     "Évaluer",
     "Des experts comparent les résultats et les coûts"
    ],
    [
     "Adopter",
     "Les guides et la formation changent"
    ]
   ]
  },
  "corps": "Cancer, cœur, maladies rares : plusieurs traitements courants sont passés par ces essais.",
  "esprit": "La recherche porte aussi sur les psychothérapies, le suicide, les dépendances et la santé mentale des jeunes.",
  "intervenants": [
   [
    "Centres hospitaliers universitaires",
    "Soins, enseignement et recherche"
   ],
   [
    "Résidents",
    "Médecins en formation, toujours supervisés"
   ],
   [
    "Comités d’éthique",
    "Protègent les participants"
   ],
   [
    "Patients partenaires",
    "Aident à choisir les bonnes questions"
   ]
  ],
  "exemple": "On vous propose de participer à une étude. Vous recevez l’information par écrit, prenez le temps d’y penser et pouvez dire non sans effet sur vos soins.",
  "confondre": [
   [
    "Résident",
    "Médecin diplômé qui se spécialise."
   ],
   [
    "Externe",
    "Étudiant en médecine en stage."
   ]
  ],
  "notions": [
   {
    "terme": "CHU",
    "definition": "Centre hospitalier universitaire : soins surspécialisés, enseignement et recherche."
   },
   {
    "terme": "Essai clinique",
    "definition": "Une étude qui teste un traitement auprès de volontaires, selon des règles strictes."
   }
  ],
  "motsCles": "CHU, étudiant, résident, essai clinique, étude, université, éthique",
  "contentType": "concept",
  "lastReviewed": "2026-12-25",
  "reviewFrequency": "annuelle",
  "sources": [
   "centre-recherche",
   "structure",
   "gmf"
  ]
 }
];
