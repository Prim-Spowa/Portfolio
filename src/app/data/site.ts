// Informations réutilisées dans l'en-tête, la page d'accueil et la page « À propos ».
export const SITE = {
  nom: 'Ali Guicheri',
  tagline: 'Journal de contribution',
  role: 'Développeur web Angular / Spring Boot',
  employeur: 'Capgemini · Montpellier',
  localisation: 'Montpellier',
  disponibilite: 'à préciser',
  github: 'https://github.com/Prim-Spowa',
  bio: [
    'Développeur web chez Capgemini à Montpellier, spécialisé Angular / Spring Boot avec une forte exigence de tests (JUnit, Jasmine, Cypress).',
    "J'ai mené une mission de rétro-ingénierie bancaire chez Arkéa, mêlant documents COBOL et agents IA (rédaction des prompts, conception du workflow d'agents), puis je participe depuis avril 2026 à la refonte du produit d'assurance Nomineo Plus chez Generali, en équipe Scrum.",
    "J'utilise GitHub Copilot et Claude Code au quotidien et je conçois mes propres agents et skills pour automatiser le cycle de développement : c'est ce qui motive la plupart des projets présentés ici (outils de test, de sécurité et de revue pour des projets Angular / Spring Boot).",
    'Je me forme en continu : japonais (JLPT N5), anglais (TOEIC visé : 785 ou plus), maths et physique.',
  ],
  parcours: [
    {
      periode: 'Depuis avril 2026',
      titre: 'Generali — refonte Nomineo Plus',
      points: [
        'Développeur Angular : tickets (bugs et évolutions) sur le projet de refonte.',
        'Équipe Scrum : Scrum Master, Tech Lead Front, développeurs back.',
        'GitHub Copilot au quotidien.',
      ],
    },
    {
      periode: 'Nov. 2025 – mars 2026',
      titre: 'Arkéa — rétro-ingénierie bancaire',
      points: [
        'Rétro-ingénierie à partir de documents COBOL, en rôle full stack.',
        "Agents IA : rédaction des prompts et conception du workflow d'agents.",
      ],
    },
    {
      periode: '2026',
      titre: 'Shape Your Future — programme Capgemini',
      points: ["Deux présentations sur l'IA devant des lycéens, pour promouvoir l'IA auprès des filières professionnelles en informatique."],
    },
    {
      periode: '2026',
      titre: 'Formations suivies',
      points: ['Activate de Capgemini (GitHub), RGPD, éthique et IA.'],
    },
  ],
  competences: [
    { domaine: 'Front-end', valeurs: ['Angular'] },
    { domaine: 'Back-end', valeurs: ['Spring Boot'] },
    { domaine: 'Tests', valeurs: ['JUnit', 'Jasmine', 'Cypress'] },
    { domaine: 'IA et outillage', valeurs: ['GitHub Copilot', 'Claude Code', "Agents et prompts", 'Skills Claude'] },
    { domaine: 'Langues', valeurs: ['Français courant', 'Anglais B1', 'Japonais débutant'] },
  ],
} as const;
