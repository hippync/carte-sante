/* Où consulter, qui fait quoi, public ou privé, quiz. Après le signe =, tout est du JSON valide. */
(window.CARTE ??= {}).outils = {
 "portes": [
  {
   "nom": "Pharmacie",
   "quand": "Un problème courant, une question sur un traitement",
   "corps": "Infection urinaire, allergie, renouvellement, vaccin",
   "esprit": "Effets d’un antidépresseur, sommeil, trouble anxieux déjà diagnostiqué",
   "comment": "Se présenter ou appeler",
   "station": "pharmaciens"
  },
  {
   "nom": "CLSC",
   "quand": "Un soin courant ou une difficulté personnelle",
   "corps": "Pansement, prélèvement, soutien à domicile",
   "esprit": "Accueil psychosocial sans rendez-vous ni référence",
   "comment": "Appeler le CLSC de son territoire",
   "station": "clsc"
  },
  {
   "nom": "GAP",
   "quand": "Vous n’avez ni médecin de famille ni IPS",
   "corps": "Une douleur ou une infection qui dure",
   "esprit": "Un besoin psychosocial pour vous ou un proche",
   "comment": "En ligne, ou au 811, option 3",
   "station": "gap"
  },
  {
   "nom": "Médecin de famille, IPS ou GMF",
   "quand": "Vous êtes inscrit dans une clinique",
   "corps": "Suivi, symptômes nouveaux, renouvellement",
   "esprit": "Déprime, anxiété, épuisement",
   "comment": "Appeler votre clinique ou utiliser Rendez-vous santé Québec",
   "station": "medecin"
  },
  {
   "nom": "Aire ouverte",
   "quand": "Vous avez entre 12 et 25 ans",
   "corps": "Sexualité, contraception, dépistage",
   "esprit": "Stress, idées noires, consommation, famille",
   "comment": "Trouver le point de service de sa région",
   "station": "clsc"
  },
  {
   "nom": "Urgence de l’hôpital",
   "quand": "Une situation grave qui ne peut pas attendre",
   "corps": "Blessure sérieuse, douleur intense et soudaine",
   "esprit": "Crise avec danger pour soi ou pour les autres",
   "comment": "S’y rendre, ou composer le 911 si la vie est en danger",
   "station": "urgence"
  }
 ],
 "quiFaitQuoi": {
  "acteurs": [
   {
    "id": "ottawa",
    "nom": "Gouvernement fédéral",
    "role": "Verse des transferts, fixe de grands principes et autorise les médicaments (Santé Canada).",
    "station": "financement",
    "rang": "cote"
   },
   {
    "id": "ministere",
    "nom": "Ministère",
    "role": "Décide des orientations, des lois et du budget.",
    "station": "ministere",
    "rang": "axe"
   },
   {
    "id": "sante-quebec",
    "nom": "Santé Québec",
    "role": "Coordonne le réseau et emploie son personnel. Structure en transition.",
    "station": "sante-quebec",
    "rang": "axe"
   },
   {
    "id": "etablissements",
    "nom": "Établissements",
    "role": "Offrent les services sur un territoire : hôpital, CLSC, CHSLD, réadaptation, protection de la jeunesse.",
    "station": "clsc",
    "rang": "axe"
   },
   {
    "id": "professionnels",
    "nom": "Professionnels",
    "role": "Évaluent, soignent, accompagnent. Une partie travaille hors des établissements, en GMF ou en pharmacie.",
    "station": "gmf",
    "rang": "axe"
   },
   {
    "id": "vous",
    "nom": "Vous",
    "role": "Décidez de vos soins, avec l’information utile.",
    "station": "droits",
    "rang": "axe"
   },
   {
    "id": "ramq",
    "nom": "RAMQ",
    "role": "Assure les personnes, paie les médecins et rembourse les médicaments couverts.",
    "station": "ramq",
    "rang": "cote"
   },
   {
    "id": "inesss",
    "nom": "INESSS",
    "role": "Évalue les médicaments et les pratiques, puis fait des recommandations.",
    "station": "medicaments",
    "rang": "cote"
   },
   {
    "id": "sante-publique",
    "nom": "Santé publique",
    "role": "Surveille et protège la santé de toute la population.",
    "station": "prevention",
    "rang": "cote"
   },
   {
    "id": "commissaire",
    "nom": "Commissaire et Protecteur du citoyen",
    "role": "Examinent les plaintes, en premier puis en deuxième recours.",
    "station": "droits",
    "rang": "cote"
   }
  ],
  "questions": [
   {
    "q": "Qui décide des priorités ?",
    "reponse": "Le ministère fixe les orientations et le budget. Santé Québec les traduit en opérations.",
    "chemin": [
     "ministere",
     "sante-quebec"
    ]
   },
   {
    "q": "Qui gère mon hôpital ou mon CLSC ?",
    "reponse": "L’établissement de votre territoire, qui relève de Santé Québec.",
    "chemin": [
     "sante-quebec",
     "etablissements"
    ]
   },
   {
    "q": "Qui paie mon médecin ?",
    "reponse": "La RAMQ, avec l’argent public, si le médecin participe au régime. La plupart sont des travailleurs autonomes.",
    "chemin": [
     "ramq",
     "professionnels",
     "vous"
    ]
   },
   {
    "q": "Qui m’aide si je suis en détresse ?",
    "reponse": "Des professionnels de votre établissement, au 811, option 2, ou à l’accueil de votre CLSC. En danger immédiat, le 911.",
    "chemin": [
     "etablissements",
     "professionnels",
     "vous"
    ]
   },
   {
    "q": "Qui décide si un médicament est couvert ?",
    "reponse": "Santé Canada autorise la vente, l’INESSS recommande, le ministre décide et la RAMQ rembourse.",
    "chemin": [
     "ottawa",
     "inesss",
     "ministere",
     "ramq"
    ]
   },
   {
    "q": "Qui agit en cas d’éclosion ?",
    "reponse": "La santé publique enquête et recommande. Les établissements et les professionnels appliquent.",
    "chemin": [
     "sante-publique",
     "etablissements",
     "professionnels"
    ]
   },
   {
    "q": "À qui me plaindre ?",
    "reponse": "Au commissaire aux plaintes de l’établissement, puis au Protecteur du citoyen si la réponse ne vous satisfait pas.",
    "chemin": [
     "vous",
     "commissaire"
    ]
   },
   {
    "q": "D’où vient l’argent ?",
    "reponse": "Des impôts, des taxes et des cotisations du Québec, avec des transferts fédéraux. Le budget est voté à Québec.",
    "chemin": [
     "vous",
     "ottawa",
     "ministere"
    ]
   }
  ]
 },
 "publicPrive": [
  {
   "service": "Voir un médecin en GMF",
   "offre": "Clinique le plus souvent privée",
   "paie": "RAMQ, si le médecin participe",
   "verifier": "Rien à payer avec une carte valide.",
   "domaine": "corps",
   "station": "public-prive"
  },
  {
   "service": "Voir un médecin non participant",
   "offre": "Clinique privée",
   "paie": "Vous",
   "verifier": "La RAMQ ne rembourse pas. Demandez le prix par écrit.",
   "domaine": "corps",
   "station": "public-prive"
  },
  {
   "service": "Rencontrer une intervenante au CLSC",
   "offre": "Réseau public",
   "paie": "L’État",
   "verifier": "Aucune référence nécessaire.",
   "domaine": "esprit",
   "station": "clsc"
  },
  {
   "service": "Psychothérapie au CLSC ou en GMF",
   "offre": "Réseau public ou clinique",
   "paie": "L’État",
   "verifier": "Une attente est possible, selon la région.",
   "domaine": "esprit",
   "station": "sante-mentale"
  },
  {
   "service": "Psychothérapie en cabinet",
   "offre": "Professionnel privé",
   "paie": "Vous ou votre assurance",
   "verifier": "Vérifiez le permis de psychothérapeute et le plafond de votre assurance.",
   "domaine": "esprit",
   "station": "sante-mentale"
  },
  {
   "service": "Consulter un psychiatre",
   "offre": "Hôpital ou clinique",
   "paie": "RAMQ, si le médecin participe",
   "verifier": "Une demande de consultation est habituellement nécessaire.",
   "domaine": "esprit",
   "station": "specialistes"
  },
  {
   "service": "Appeler le 811 ou 1 866 APPELLE",
   "offre": "Services publics et communautaires",
   "paie": "L’État",
   "verifier": "Gratuit et confidentiel.",
   "domaine": "esprit",
   "station": "info-811"
  },
  {
   "service": "Se faire opérer à l’hôpital",
   "offre": "Réseau public",
   "paie": "Régime public",
   "verifier": "Certains extras, comme une chambre privée, peuvent être facturés.",
   "domaine": "corps",
   "station": "chirurgie"
  },
  {
   "service": "Se faire opérer en clinique privée",
   "offre": "Clinique privée",
   "paie": "L’État, si l’hôpital vous y envoie. Sinon, vous",
   "verifier": "Demandez qui paie avant d’accepter.",
   "domaine": "corps",
   "station": "chirurgie"
  },
  {
   "service": "Résonance magnétique",
   "offre": "Hôpital ou clinique",
   "paie": "Régime public à l’hôpital",
   "verifier": "En clinique, elle est en général à vos frais ou à ceux de votre assurance.",
   "domaine": "corps",
   "station": "imagerie"
  },
  {
   "service": "Physiothérapie",
   "offre": "Réseau public ou clinique",
   "paie": "L’État dans le réseau public. Vous ou votre assurance en clinique",
   "verifier": "La CNESST ou la SAAQ peuvent payer après un accident.",
   "domaine": "corps",
   "station": "readaptation"
  },
  {
   "service": "Médicament sur ordonnance",
   "offre": "Pharmacie privée",
   "paie": "Votre régime public ou privé, et vous",
   "verifier": "Une franchise et une coassurance s’appliquent souvent.",
   "domaine": "les deux",
   "station": "ramq"
  },
  {
   "service": "Transport en ambulance",
   "offre": "Service public ou entreprise mandatée",
   "paie": "En partie vous",
   "verifier": "Des exceptions existent, notamment à 65 ans et plus sous conditions.",
   "domaine": "les deux",
   "station": "urgence"
  },
  {
   "service": "Dentiste",
   "offre": "Cabinet privé",
   "paie": "Vous, votre assurance ou un programme public",
   "verifier": "Moins de 10 ans et certaines situations : RAMQ. Un programme fédéral existe aussi.",
   "domaine": "corps",
   "station": "ramq"
  },
  {
   "service": "Vivre en CHSLD public",
   "offre": "Réseau public",
   "paie": "L’État et le résident",
   "verifier": "La contribution dépend de la capacité de payer.",
   "domaine": "les deux",
   "station": "hebergement"
  }
 ],
 "quiz": [
  {
   "question": "Vous êtes inquiet pour un ami qui va mal, sans danger immédiat. Quelle option du 811 ?",
   "choix": [
    "Option 1",
    "Option 2",
    "Option 3"
   ],
   "bonne": 1,
   "explication": "L’option 2, Info-Social, est ouverte jour et nuit, y compris pour les proches.",
   "station": "info-811"
  },
  {
   "question": "Vous n’avez pas de médecin de famille et votre toux dure. Quel guichet répond à ce besoin ponctuel ?",
   "choix": [
    "Le GAMF",
    "Le GAP",
    "La RAMQ"
   ],
   "bonne": 1,
   "explication": "Le GAP répond à un besoin ponctuel. Le GAMF sert à s’inscrire pour un suivi à long terme.",
   "station": "gap"
  },
  {
   "question": "À l’urgence, qu’est-ce qui décide de l’ordre de passage ?",
   "choix": [
    "L’heure d’arrivée",
    "La gravité",
    "L’âge"
   ],
   "bonne": 1,
   "explication": "Le triage classe les situations de 1 à 5 selon la gravité, physique ou mentale.",
   "station": "urgence"
  },
  {
   "question": "Qui peut prescrire un médicament ?",
   "choix": [
    "Un psychiatre",
    "Une psychologue",
    "Une travailleuse sociale"
   ],
   "bonne": 0,
   "explication": "Le psychiatre est médecin. Les psychologues offrent la psychothérapie et l’évaluation.",
   "station": "specialistes"
  },
  {
   "question": "Faut-il une référence médicale pour aller à l’accueil psychosocial du CLSC ?",
   "choix": [
    "Oui, toujours",
    "Non",
    "Seulement avant 18 ans"
   ],
   "bonne": 1,
   "explication": "On peut s’y présenter sans rendez-vous et sans référence.",
   "station": "clsc"
  },
  {
   "question": "Une clinique privée refuse-t-elle forcément la carte soleil ?",
   "choix": [
    "Oui",
    "Non, cela dépend du médecin",
    "Seulement en région"
   ],
   "bonne": 1,
   "explication": "Beaucoup de cliniques privées ont des médecins participants, payés par la RAMQ.",
   "station": "public-prive"
  },
  {
   "question": "Qui calcule la contribution d’une personne hébergée en CHSLD public ?",
   "choix": [
    "Le CHSLD",
    "La RAMQ",
    "La municipalité"
   ],
   "bonne": 1,
   "explication": "La RAMQ la calcule selon la capacité de payer.",
   "station": "hebergement"
  },
  {
   "question": "Quelle est la différence entre dépistage et diagnostic ?",
   "choix": [
    "Aucune",
    "Le dépistage se fait sans symptôme",
    "Le diagnostic est gratuit, pas le dépistage"
   ],
   "bonne": 1,
   "explication": "Un dépistage indique un risque. D’autres examens confirment ou écartent la maladie.",
   "station": "depistage"
  },
  {
   "question": "La réponse de l’établissement à votre plainte ne vous satisfait pas. Où aller ?",
   "choix": [
    "Au Protecteur du citoyen",
    "À la RAMQ",
    "À l’INESSS"
   ],
   "bonne": 0,
   "explication": "C’est le deuxième recours. Il est gratuit et indépendant.",
   "station": "droits"
  },
  {
   "question": "Qui autorise la vente d’un nouveau médicament ?",
   "choix": [
    "La RAMQ",
    "Santé Canada",
    "Le pharmacien"
   ],
   "bonne": 1,
   "explication": "L’INESSS et le ministre décident ensuite de son remboursement au Québec.",
   "station": "medicaments"
  },
  {
   "question": "La réadaptation sert-elle aussi en santé mentale ?",
   "choix": [
    "Non, seulement au corps",
    "Oui"
   ],
   "bonne": 1,
   "explication": "La réadaptation psychosociale aide à retrouver une routine, un travail, des liens.",
   "station": "readaptation"
  },
  {
   "question": "Quelle ligne offre de l’aide en prévention du suicide, jour et nuit ?",
   "choix": [
    "1 866 APPELLE",
    "Le GAMF",
    "Clic Santé"
   ],
   "bonne": 0,
   "explication": "1 866 277-3553, texto au 535353 ou clavardage à suicide.ca.",
   "station": "sante-mentale"
  }
 ]
};
