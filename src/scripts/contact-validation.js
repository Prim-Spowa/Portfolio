/**
 * Story technique 4.1 — Formulaire de contact.
 *
 * Validation "métier" du formulaire de contact, isolée du DOM pour rester
 * testable unitairement (voir tests/contact-validation.test.mjs) et
 * réutilisable côté client (src/pages/contact.astro).
 */

// Regex volontairement simple (pas de RFC 5322 complète) : on vérifie une
// forme plausible "texte@texte.texte" sans espace, suffisant pour une
// validation cliente de premier niveau — le format réel est de toute façon
// revérifié par Netlify/le navigateur (input type="email").
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * @typedef {{ name: string, email: string, message: string }} ContactFormData
 * @typedef {{ name?: string, email?: string, message?: string }} ContactFormErrors
 */

/**
 * Valide les champs du formulaire de contact.
 *
 * @param {Partial<ContactFormData>} data - Valeurs brutes des champs (peuvent être undefined/null).
 * @returns {{ valid: boolean, errors: ContactFormErrors }}
 *   `valid` est `true` uniquement si aucun champ n'est en erreur.
 *   `errors` ne contient que les clés des champs invalides, avec un message utilisateur en français.
 */
export function validateContactForm(data) {
	const name = (data?.name ?? '').trim();
	const email = (data?.email ?? '').trim();
	const message = (data?.message ?? '').trim();

	/** @type {ContactFormErrors} */
	const errors = {};

	if (!name) {
		errors.name = 'Merci de renseigner votre nom.';
	}

	if (!email) {
		errors.email = 'Merci de renseigner votre email.';
	} else if (!EMAIL_PATTERN.test(email)) {
		errors.email = 'Merci de renseigner un email valide (ex. vous@exemple.com).';
	}

	if (!message) {
		errors.message = 'Merci de renseigner un message.';
	}

	return { valid: Object.keys(errors).length === 0, errors };
}
