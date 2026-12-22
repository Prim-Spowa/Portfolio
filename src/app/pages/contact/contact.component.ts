import { Component, ElementRef, inject, signal } from '@angular/core';
import { ContactFormErrors, validateContactForm } from '../../lib/contact-validation';
import { RevealDirective } from '../../core/reveal.directive';

const FIELDS = ['name', 'email', 'message'] as const;

/**
 * Formulaire de contact via Netlify Forms.
 * Le HTML prérendu contient `data-netlify="true"` (détecté par Netlify au déploiement) ; la soumission
 * reste un POST natif vers /merci. On n'importe volontairement pas FormsModule : il intercepterait
 * l'envoi natif. La validation n'empêche l'envoi que si elle échoue.
 */
@Component({
  selector: 'app-contact',
  imports: [RevealDirective],
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly errors = signal<ContactFormErrors>({});

  protected onSubmit(event: SubmitEvent): void {
    const form = event.target as HTMLFormElement;
    const data = Object.fromEntries(FIELDS.map((f) => [f, (form.elements.namedItem(f) as HTMLInputElement | null)?.value ?? '']));
    const { valid, errors } = validateContactForm(data);
    this.errors.set(errors);

    if (!valid) {
      event.preventDefault();
      // Focus sur le premier champ en erreur (clavier / lecteur d'écran).
      const first = FIELDS.find((f) => errors[f]);
      if (first) this.host.nativeElement.querySelector<HTMLElement>(`#${first}`)?.focus();
    }
  }
}
