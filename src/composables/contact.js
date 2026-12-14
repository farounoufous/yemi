import { profile } from '../data/portfolio'

// Assemblés seulement au moment du clic (jamais dans le HTML de la page)
export const getEmail = () => `${profile.emailUser}@${profile.emailDomain}`
export const getPhone = () => profile.phoneParts.join('')
