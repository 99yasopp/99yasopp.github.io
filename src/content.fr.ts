/**
 * French copy. Every key here matches a `data-i18n` value in index.html.
 * The English text lives in index.html and is restored from the DOM snapshot at boot.
 */
export const fr: Record<string, string> = {
  'skip.text': 'Aller au contenu',

  'nav.aria': 'Navigation principale',
  'nav.work': 'Projets',
  'nav.about': 'À propos',
  'nav.path': 'Parcours',
  'nav.skills': 'Compétences',
  'nav.contact': 'Contact',

  'hero.meta': 'Étudiant en informatique · Alger · 2026',
  'hero.support':
    'Je construis des systèmes complets : une application qui héberge un jeu multijoueur depuis un téléphone, une carte du monde pensée pour rester fluide sur mobile.',
  'hero.cta': 'Voir mes projets',

  'sec.about': 'À propos',
  'about.p1':
    "Je suis étudiant en informatique en filière MI à l'ENSTA — l'École nationale supérieure des technologies avancées — à Alger. J'apprends en construisant l'ensemble : l'interface, la logique, et les parties qu'on oublie souvent, comme la couche réseau ou le budget de performance sur un téléphone.",
  'about.p2':
    "L'essentiel de ce que je sais vient du fait de découper un problème jusqu'à ce que les pièces deviennent simples. Les algorithmes et la programmation dynamique sont mes points forts, et je finis toujours sur des projets où la difficulté n'est pas l'écran mais ce qui tourne derrière.",

  'dp.title': 'Programmation dynamique',
  'dp.help':
    "Cliquez sur une case pour la bloquer. Comptez les chemins monotones du départ à l'arrivée.",
  'dp.paths': 'Chemins',

  'sec.work': 'Projets',

  'work.noctwolf.meta': '2026 · Application Android · Seul',
  'work.noctwolf.p1':
    "Un gestionnaire de partie de loup-garou pour Android où un seul téléphone fait tourner toute la table. Le téléphone hôte est le serveur ; les joueurs rejoignent depuis l'application ou depuis un navigateur sur le même Wi-Fi.",
  'work.noctwolf.p2':
    "J'ai construit le tableau de bord du narrateur pour les phases, les votes, les actions de nuit et les minuteurs, les configurations de rôles classiques et personnalisées, et un client web invité pour que les joueurs puissent rejoindre sans rien installer. Les rôles peuvent être générés par une IA avec la clé API de l'hôte. Disponible en anglais, français et arabe avec une mise en page RTL complète.",
  'work.noctwolf.p3':
    "Le plus dur était d'héberger un vrai serveur sur un téléphone et de garder tous les clients synchronisés sur le réseau local, avec les reconnexions et les arrivées tardives, sans casser l'état de la partie.",
  'work.noctwolf.stack': 'Expo · React Native · TypeScript · sockets locaux · mDNS',
  'work.noctwolf.code': 'Code',
  'work.noctwolf.download': 'Télécharger',

  'work.wrld.meta': '2026 · Application web · Seul',
  'work.wrld.p1':
    "Une carte du monde que l'on peut déplacer et où l'on peut chercher un pays. Cliquez sur un pays pour ses données, ses chiffres de la Banque mondiale et ses voisins, ou revenez en 1000, 1500, 1815 et 1914 pour voir le monde dessiné avec de vraies frontières historiques plutôt qu'avec les frontières actuelles.",
  'work.wrld.p2':
    "Elle mesure la distance à vol d'oiseau, dessine une ombre jour/nuit à partir de la position réelle du soleil, classe les pays par population, superficie et PIB, garde chaque vue dans l'URL pour qu'elle soit partageable, et se pilote entièrement au clavier. Sans backend : la géométrie est simplifiée et quantifiée à la compilation et livrée en JSON, donc la carte se charge sans bibliothèque de cartes.",
  'work.wrld.p3':
    'Le plus dur était la performance mobile : la carte devait rester fluide sur un téléphone sans WebGL, donc le rendu ne redessine que ce qui change.',
  'work.wrld.stack': 'React · TypeScript · Vite · d3-geo · SVG',
  'work.wrld.code': 'Code',
  'work.wrld.open': 'Ouvrir le site',

  'work.mine.meta': '2021 · Scratch · Seul · Première place',
  'work.mine.p1':
    "Un démineur complet construit dans Scratch pour un concours de collège, où il a terminé premier. Sans bibliothèque et sans recherche : la disposition des mines, la numérotation et la logique de révélation ont été pensées à la main.",
  'work.mine.nolink': 'Pas de version publique',

  'sec.path': 'Parcours',
  'path.1':
    'Première place au concours de programmation du collège, avec un démineur créé de zéro dans Scratch.',
  'path.2': 'Baccalauréat, filière mathématiques, 18,12/20.',
  'path.3': "Entrée à l'ENSTA, Alger, en filière MI : mathématiques et informatique.",
  'path.4':
    "Major de promo du deuxième semestre et de l'année, avec une moyenne annuelle de 17,04/20.",
  'path.5': 'NoctWolf, ma première application en réseau.',
  'path.6': 'Wrld/Map, une carte construite autour des limites de performance mobile.',

  'sec.skills': 'Compétences',
  'skills.strong': 'Solide',
  'skills.comfortable': "À l'aise",
  'skills.learning': 'En apprentissage',
  'skills.s1':
    'Python · Algorithmes et programmation dynamique · Agents IA et workflows agentiques · Réseaux informatiques · Résolution de problèmes · Anglais, français et arabe',
  'skills.s2':
    "C · TypeScript · Développement frontend et design d'interface · Expo / React Native · Linux · Git et GitHub",
  'skills.s3': 'React pour le web · Développement backend · Cybersécurité · Espagnol',

  'sec.outside': 'En dehors du code',
  'interest.games.title': 'Jeux.',
  'interest.games.body':
    "Je joue à des jeux de réflexion et d'évasion, et je joue sous Linux. Faire tourner un jeu disponible seulement sous Windows demande de lire l'erreur, de trouver la bonne couche et de tester jusqu'à ce que ça marche : c'est la même boucle que le débogage.",
  'interest.film.title': 'Cinéma et séries.',
  'interest.film.body':
    "Mr. Robot est ce qui m'a donné envie de comprendre les systèmes, la sécurité et le fonctionnement réel des machines. Je regarde en anglais et en français, et les deux se sont améliorés comme ça.",
  'interest.sport.title': 'Sport.',
  'interest.sport.body':
    "La salle me vide la tête après une longue journée. Le volley-ball me fait travailler en équipe plutôt que devant un écran.",

  'sec.contact': 'Contact',
  'contact.lead':
    "Ouvert aux stages, aux projets étudiants, et à tout ce dont la difficulté est l'algorithme.",

  'footer.top': 'Haut de page',

  'doc.title': 'Yasser El Mahdi Yamoun — Étudiant en informatique',
  'meta.description':
    "Étudiant en informatique à l'ENSTA, Alger. Je construis des systèmes complets : une application Android qui héberge un jeu multijoueur, et une carte du monde pensée pour rester fluide sur mobile.",
  'noscript.text':
    'Le fond 3D et la grille interactive nécessitent JavaScript. Tout le reste est lisible sans. Courriel : yamounyassermahdi@gmail.com',

  'ui.light': 'Clair',
  'ui.dark': 'Sombre',
  'ui.switchLight': 'Passer au thème clair',
  'ui.switchDark': 'Passer au thème sombre',
  'ui.switchFr': 'Passer en français',
  'ui.switchEn': 'Passer en anglais',
};

/** English strings for the two header controls (everything else is in index.html). */
export const enUi = {
  light: 'Light',
  dark: 'Dark',
  switchLight: 'Switch to light theme',
  switchDark: 'Switch to dark theme',
  switchFr: 'Switch to French',
  switchEn: 'Switch to English',
};
