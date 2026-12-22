import { validateContactForm } from './contact-validation';

describe('validateContactForm', () => {
  const ok = { name: 'Ada Lovelace', email: 'ada@example.com', message: 'Bonjour, je souhaite échanger sur un projet.' };

  it('cas nominal : tous les champs valides -> aucune erreur', () => {
    expect(validateContactForm(ok)).toEqual({ valid: true, errors: {} });
  });

  it('nom manquant -> erreur sur name uniquement', () => {
    const r = validateContactForm({ ...ok, name: '' });
    expect(r.valid).toBe(false);
    expect(r.errors.name).toBeTruthy();
    expect(r.errors.email).toBeUndefined();
    expect(r.errors.message).toBeUndefined();
  });

  it("nom composé d'espaces -> traité comme manquant", () => {
    const r = validateContactForm({ ...ok, name: '   ' });
    expect(r.valid).toBe(false);
    expect(r.errors.name).toBeTruthy();
  });

  it('email manquant -> erreur « requis »', () => {
    const r = validateContactForm({ ...ok, email: '' });
    expect(r.valid).toBe(false);
    expect(r.errors.email).toMatch(/renseigner votre email/);
  });

  it('email invalide -> erreur « format »', () => {
    const r = validateContactForm({ ...ok, email: 'pas-un-email' });
    expect(r.valid).toBe(false);
    expect(r.errors.email).toMatch(/email valide/);
  });

  it('message manquant -> erreur sur message uniquement', () => {
    const r = validateContactForm({ ...ok, message: '' });
    expect(r.valid).toBe(false);
    expect(r.errors.message).toBeTruthy();
    expect(r.errors.name).toBeUndefined();
    expect(r.errors.email).toBeUndefined();
  });

  it('tous les champs manquants -> une erreur par champ', () => {
    const r = validateContactForm({ name: '', email: '', message: '' });
    expect(Object.keys(r.errors).sort()).toEqual(['email', 'message', 'name']);
  });

  it('données absentes -> ne plante pas', () => {
    expect(Object.keys(validateContactForm({}).errors).sort()).toEqual(['email', 'message', 'name']);
    expect(validateContactForm(null).valid).toBe(false);
  });
});
