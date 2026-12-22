import { Component, ElementRef, DestroyRef, afterNextRender, inject, input } from '@angular/core';
import { MotionService } from '../core/motion.service';

/** Sceau de cire « A.G. » : le cercle se trace au chargement, l'anneau pointillé fait un tour. */
@Component({
  selector: 'app-seal',
  template: `
    <svg class="seal" viewBox="0 0 120 120" role="img" aria-label="Sceau A.G." [attr.width]="size()" [attr.height]="size()">
      <circle class="seal-disc" cx="60" cy="60" r="55" />
      <circle class="seal-ring seal-ring-out" cx="60" cy="60" r="55" pathLength="1" />
      <circle class="seal-ring seal-ring-in" cx="60" cy="60" r="46" />
      <text class="seal-letter seal-a" x="49" y="76" text-anchor="middle">A</text>
      <text class="seal-letter seal-g" x="72" y="76" text-anchor="middle">G</text>
    </svg>
  `,
})
export class SealComponent {
  readonly size = input(44);

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const motion = inject(MotionService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      motion.load().then((m) => {
        if (!m) return;
        const { gsap } = m;
        const ctx = gsap.context(() => {
          gsap
            .timeline({ defaults: { ease: 'power2.out' } })
            .from('.seal-ring-out', { strokeDashoffset: 1, duration: 1.1 })
            .from('.seal-disc', { opacity: 0, scale: 0.7, transformOrigin: '50% 50%', duration: 0.5 }, '-=0.6')
            .from('.seal-letter', { opacity: 0, y: 8, stagger: 0.12, duration: 0.5 }, '-=0.3')
            .from('.seal-ring-in', { rotation: -180, transformOrigin: '50% 50%', duration: 1.2, ease: 'power3.inOut' }, 0.3);
        }, host);
        destroyRef.onDestroy(() => ctx.revert());
      });
    });
  }
}
