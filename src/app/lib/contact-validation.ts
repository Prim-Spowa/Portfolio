/**
 * Validation « métier » du formulaire de contact, isolée du DOM pour rester testable
 * unitairement et réutilisable par le composant.
 */

// Forme plausible « texte@texte.texte » sans espace : suffisant côté client,
// le format réel est de toute façon revérifié par le navigateur et Netlify.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

export function validateContactForm(data: Partial<ContactFormData> | null | undefined): {
  valid: boolean;
  errors: ContactFormErrors;
} {
  const name = (data?.name ?? '').trim();
  const email = (data?.email ?? '').trim();
  const message = (data?.message ?? '').trim();
  const errors: ContactFormErrors = {};

  if (!name) errors.name = 'Merci de renseigner votre nom.';

  if (!email) errors.email = 'Merci de renseigner votre email.';
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Merci de renseigner un email valide (ex. vous@exemple.com).';

  if (!message) errors.message = 'Merci de renseigner un message.';

  return { valid: Object.keys(errors).length === 0, errors };
}
