export const NAV_LINKS = [
  { label: 'Fonctionnalités', href: '#fonctionnalites' },
  { label: 'Sécurité', href: '#securite' },
  { label: 'Premium', href: '#premium' },
  { label: 'Aide', href: '#aide' },
];

export const FEATURES = [
  {
    id: 'chat',
    title: 'Chatbot IA conversationnel',
    text: 'Un dialogue écrit bienveillant, disponible à tout moment, conçu pour vous accompagner au quotidien.',
    tone: 'mint' as const,
  },
  {
    id: 'cadre',
    title: 'Cadre validé par des psychologues',
    text: 'Prompts, règles et garde-fous conçus avec des professionnels pour des réponses encadrées et responsables.',
    tone: 'sky' as const,
  },
  {
    id: 'detresse',
    title: 'Détection de détresse',
    text: 'Analyse intelligente des messages pour prioriser une réponse adaptée et orienter vers l’aide adaptée.',
    tone: 'lavender' as const,
  },
  {
    id: 'voix',
    title: 'Voix en version 2',
    text: 'Speech-to-text et text-to-speech pour une conversation naturelle, au-delà du texte.',
    tone: 'mint' as const,
  },
  {
    id: 'majeur',
    title: 'Accès réservé aux majeurs',
    text: 'Vérification de la majorité à l’inscription pour un espace sécurisé et responsable.',
    tone: 'sky' as const,
  },
  {
    id: 'rgpd',
    title: 'Confidentialité & HDS',
    text: 'Données hébergées chez un hébergeur certifié HDS, chiffrement et consentement RGPD intégrés.',
    tone: 'lavender' as const,
  },
];

export const CHAT_MESSAGES = [
  { from: 'bot' as const, text: 'Bonjour. Je suis là pour vous écouter. Comment vous sentez-vous aujourd’hui ?' },
  { from: 'user' as const, text: 'Je me sens un peu submergé ces derniers jours…' },
  { from: 'bot' as const, text: 'Merci de me le partager. Prenons un instant : qu’est-ce qui pèse le plus en ce moment ?' },
];

export const HELP_NUMBERS = [
  { name: '3114', desc: 'Numéro national de prévention du suicide', note: '24h/24 · Gratuit' },
  { name: '15', desc: 'SAMU — urgences médicales', note: 'Urgence vitale' },
  { name: '112', desc: 'Numéro d’urgence européen', note: 'Tous réseaux' },
  { name: 'Fil Santé Jeunes', desc: 'Écoute et orientation', note: '0 800 235 236' },
];

export const SECURITY_POINTS = [
  { title: 'Hébergement HDS', text: 'Données de santé chez un hébergeur certifié.' },
  { title: 'Chiffrement TLS', text: 'Protection en transit et au repos.' },
  { title: 'Consentement RGPD', text: 'Contrôle clair de vos données personnelles.' },
  { title: 'Suppression de compte', text: 'Droit à l’oubli, accessible depuis le profil.' },
];

export const PREMIUM_PERKS = [
  'Personnalisation avancée du compagnon',
  'Thèmes et ambiances immersives',
  'Historique enrichi et insights bien-être',
  'Accès prioritaire aux nouveautés vocales',
];

export const STATS = [
  { value: '24/7', label: 'Écoute continue' },
  { value: 'HDS', label: 'Hébergement certifié' },
  { value: 'V1→V2', label: 'Texte puis voix' },
  { value: '18+', label: 'Réservé aux majeurs' },
];

export const IMAGES = {
  hero: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1600&q=80',
  yoga: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=900&q=80',
  spa: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=900&q=80',
  nature: 'https://images.unsplash.com/photo-1474418397713-7ede21d49118?w=900&q=80',
  calm: 'https://images.pexels.com/photos/3759657/pexels-photo-3759657.jpeg?auto=compress&cs=tinysrgb&w=1200',
  meditation: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=900',
  breath: 'https://images.pexels.com/photos/3822906/pexels-photo-3822906.jpeg?auto=compress&cs=tinysrgb&w=900',
};
