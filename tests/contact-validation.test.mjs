// Story technique 4.1 — Tests unitaires de la validation du formulaire de contact.
// Utilise le test runner natif de Node (>=22.12, cf. package.json "engines") : aucune
// dépendance de test à installer. Lancer avec `npm test`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateContactForm } from '../src/scripts/contact-validation.js';

test('cas nominal : tous les champs valides -> aucune erreur', () => {
	const result = validateContactForm({
		name: 'Ada Lovelace',
		email: 'ada@example.com',
		message: 'Bonjour, je souhaite échanger sur un projet.',
	});

	assert.equal(result.valid, true);
	assert.deepEqual(result.errors, {});
});

test('champ nom manquant -> erreur sur name uniquement', () => {
	const result = validateContactForm({
		name: '',
		email: 'ada@example.com',
		message: 'Un message.',
	});

	assert.equal(result.valid, false);
	assert.ok(result.errors.name);
	assert.equal(result.errors.email, undefined);
	assert.equal(result.errors.message, undefined);
});

test('champ nom composé uniquement d\'espaces -> traité comme manquant', () => {
	const result = validateContactForm({
		name: '   ',
		email: 'ada@example.com',
		message: 'Un message.',
	});

	assert.equal(result.valid, false);
	assert.ok(result.errors.name);
});

test('champ email manquant -> erreur "requis"', () => {
	const result = validateContactForm({
		name: 'Ada',
		email: '',
		message: 'Un message.',
	});

	assert.equal(result.valid, false);
	assert.match(result.errors.email, /renseigner votre email/);
});

test('champ email au format invalide -> erreur "format"', () => {
	const result = validateContactForm({
		name: 'Ada',
		email: 'pas-un-email',
		message: 'Un message.',
	});

	assert.equal(result.valid, false);
	assert.match(result.errors.email, /email valide/);
});

test('champ message manquant -> erreur sur message uniquement', () => {
	const result = validateContactForm({
		name: 'Ada',
		email: 'ada@example.com',
		message: '',
	});

	assert.equal(result.valid, false);
	assert.ok(result.errors.message);
	assert.equal(result.errors.name, undefined);
	assert.equal(result.errors.email, undefined);
});

test('tous les champs manquants -> une erreur par champ', () => {
	const result = validateContactForm({ name: '', email: '', message: '' });

	assert.equal(result.valid, false);
	assert.deepEqual(Object.keys(result.errors).sort(), ['email', 'message', 'name']);
});

test('données absentes (undefined) -> ne plante pas et retourne les erreurs attendues', () => {
	const result = validateContactForm({});

	assert.equal(result.valid, false);
	assert.deepEqual(Object.keys(result.errors).sort(), ['email', 'message', 'name']);
});
