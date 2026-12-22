import { Component, ElementRef, DestroyRef, afterNextRender, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MotionService } from '../../core/motion.service';

@Component({
  selector: 'app-thanks',
  imports: [RouterLink],
  template: `
    <section>
      <div class="wrap">
        <p class="eyebrow">Dépêche — 04</p>
        <h1 class="section-title">Merci !</h1>
        <span class="stamp stamp-big">Reçu</span>
        <p class="lede">Votre message a bien été envoyé. Je vous répondrai dès que possible.</p>
        <a class="btn ghost" routerLink="/">Retour à l'accueil</a>
      </div>
    </section>
  `,
})
export class ThanksComponent {
  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const motion = inject(MotionService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      motion.load().then((m) => {
        if (!m) return;
        const ctx = m.gsap.context(() => {
          m.gsap.from('.stamp-big', { scale: 3, opacity: 0, rotation: 14, duration: 0.5, delay: 0.2, ease: 'back.out(2.2)' });
        }, host);
        destroyRef.onDestroy(() => ctx.revert());
      });
    });
  }
}
