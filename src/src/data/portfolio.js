// Tout ce qui n'est pas du texte traduit se change ici.
// Adresse publique du site : si vous changez de domaine, modifiez seulement cette ligne
// (puis public/robots.txt et public/sitemap.xml).
export const siteUrl = 'https://farounoufous.vercel.app'
export const siteName = 'FAROU Noufous'

export const profile = {
  email: 'noufousyemi@gmail.com',
  phone: '00229 0140438352',
  cv: '/CV_Farou_Noufous.pdf', // le fichier est dans public/ ; en ligne, il est servi à la racine du site
  links: { github: 'https://github.com/farounoufous/', linkedin: 'https://www.linkedin.com/in/farou-noufous-07a6a8367/' }
}

// Compétences regroupées par domaine (les titres des groupes sont dans src/locales/*.json)
export const skillGroups = [
  { id: 'frontend', items: ['Vue.js', 'React JS', 'Angular'] },
  { id: 'backend', items: ['Node.js', 'Python', 'Laravel', 'MySQL', 'MongoDB'] },
  { id: 'mobile', items: ['React Native', 'Git & GitHub', 'Vercel'] }
]

// Pour chaque projet :
//   demo  = lien de la démo en ligne
//   code  = lien du dépôt GitHub du projet (ex. 'https://github.com/farounoufous/nom-du-depot')
//   video = lien d'une courte vidéo de présentation (YouTube, Loom...)
// Un lien laissé vide ('') n'est pas affiché. Captures : public/projects/ puis images: [...]
export const projects = [
  { id: 'wifidrop', tags: ['Vue.js', 'Node.js'], colors: ['#e3e7ff', '#f7e1ea'], images: [{ src: '/projects/wifidrop.png', device: 'desktop' }], demo: 'https://wifidrop-ysln.onrender.com/', code: '', video: '' },
  { id: 'subline', tags: ['Vue', 'Node.js', 'Socket.IO'], colors: ['#f1e8ff', '#e3e7ff'], images: [{ src: '/projects/subline.png', device: 'desktop' }], demo: 'https://subline-65gp.vercel.app/', code: '', video: '' },
  { id: 'modulive', tags: ['React Native', 'NodeJs', 'Socket.IO', 'MongoDB'], colors: ['#dfe6ff', '#efe5fa'], images: [{ src: '/projects/modulive.png', device: 'desktop' }], demo: 'https://modulive.vercel.app/', code: '', video: '' },
  { id: 'codeduel', tags: ['ReactJs', 'NodeJS', 'Python', 'MongoDB'], colors: ['#f7e1ea', '#e8ecff'], images: [{ src: '/projects/codeduel.png', device: 'desktop' }], demo: 'https://codebyduel.netlify.app/', code: '', video: '' },
  { id: 'clearway', tags: ['ReactJs', 'NodeJS', 'Python', 'MongoDB'], colors: ['#f7e1ea', '#e8ecff'], images: [{ src: '/projects/clearway.png', device: 'mobile' }], demo: 'https://clearway-phi.vercel.app/', code: '', video: '' }
]

export const slidesOf = (p) =>
  p.images.length ? p.images : [{ device: 'desktop' }, { device: 'mobile' }, { device: 'desktop' }]
