// Tout ce qui n'est pas du texte traduit se change ici.
// Adresse publique du site : si vous changez de domaine, modifiez seulement cette ligne
// (puis public/robots.txt et public/sitemap.xml).
export const siteUrl = 'https://farounoufous.vercel.app'
export const siteName = 'FAROU Noufous'

export const profile = {
  // E-mail et téléphone sont découpés : ils n'apparaissent pas en clair dans la page, seulement après un clic.
  emailUser: 'noufousyemi',
  emailDomain: 'gmail.com',
  phoneParts: ['+229', '01', '40', '43', '83', '52'],
  cv: '/CV_Farou_Noufous.pdf', // le fichier est dans public/ ; en ligne, il est servi à la racine du site
  links: { github: 'https://github.com/farounoufous/', linkedin: 'https://www.linkedin.com/in/farou-noufous-07a6a8367/' }
}

// Compétences par domaine. Un texte simple = nom de technologie (identique dans les deux langues).
// { t: 'clé' } = notion traduite, à modifier dans src/locales/*.json (skills.items). Titres des groupes : skills.groups.
export const skillGroups = [
  { id: 'frontend', items: ['Vue.js', 'React JS', 'Angular', 'JavaScript (ES6+)', 'HTML5', 'CSS3', { t: 'responsive' }] },
  { id: 'backend', items: ['Node.js', 'Laravel (PHP)', 'Python', { t: 'restApi' }, 'Socket.IO', 'MySQL', 'MongoDB'] },
  { id: 'mobile', items: ['React Native', 'Git & GitHub', 'Vercel', 'Render', 'Netlify'] },
  { id: 'ai', items: ['Whisper (IA / WebAssembly)', 'WebAssembly', 'PWA', { t: 'offline' }] },
  { id: 'quality', items: [{ t: 'a11y' }, 'SEO', { t: 'perf' }, { t: 'i18n' }] },
  { id: 'soft', items: [{ t: 'autonomy' }, { t: 'rigor' }, { t: 'learning' }, { t: 'french' }, { t: 'english' }] }
]

// Pour chaque projet :
//   demo  = lien de la démo en ligne
//   code  = lien du dépôt GitHub du projet (ex. 'https://github.com/farounoufous/nom-du-depot')
//   video = lien d'une courte vidéo de présentation (YouTube, Loom...)
// Un lien laissé vide ('') n'est pas affiché. Captures : public/projects/ puis images: [...]
export const projects = [
  { id: 'wifidrop', tags: ['Vue.js', 'Node.js'], colors: ['#e3e7ff', '#f7e1ea'], images: [{ src: '/projects/wifidrop.webp', device: 'desktop' }], demo: 'https://wifidrop-ysln.onrender.com/', code: '', video: '' },
  { id: 'subline', tags: ['Vue', 'Node.js', 'Socket.IO'], colors: ['#f1e8ff', '#e3e7ff'], images: [{ src: '/projects/subline.webp', device: 'desktop' }], demo: 'https://subline-65gp.vercel.app/', code: '', video: '' },
  { id: 'modulive', tags: ['React Native', 'NodeJs', 'Socket.IO', 'MongoDB'], colors: ['#dfe6ff', '#efe5fa'], images: [{ src: '/projects/modulive.webp', device: 'desktop' }], demo: 'https://modulive.vercel.app/', code: '', video: '' },
  { id: 'codeduel', tags: ['ReactJs', 'NodeJS', 'Python', 'MongoDB'], colors: ['#f7e1ea', '#e8ecff'], images: [{ src: '/projects/codeduel.webp', device: 'desktop' }], demo: 'https://codebyduel.netlify.app/', code: '', video: '' },
  { id: 'clearway', tags: ['ReactJs', 'NodeJS', 'Python', 'MongoDB'], colors: ['#f7e1ea', '#e8ecff'], images: [{ src: '/projects/clearway.webp', device: 'mobile' }], demo: 'https://clearway-phi.vercel.app/', code: '', video: '' }
]

export const slidesOf = (p) =>
  p.images.length ? p.images : [{ device: 'desktop' }, { device: 'mobile' }, { device: 'desktop' }]

// Formulaire de contact. Collez ici l'adresse de votre formulaire Formspree (https://formspree.io, gratuit) :
//   1) créez un compte, 2) « New form » avec votre e-mail, 3) copiez l'adresse du type https://formspree.io/f/abcdwxyz
// Laissée vide, le formulaire ouvre simplement la messagerie du visiteur.
export const formEndpoint = ''
