import { Directive, ElementRef, DestroyRef, afterNextRender, inject, input } from '@angular/core';
import { MotionService } from './motion.service';

/** Fait apparaître l'élément (glissement + fondu) quand il entre dans la fenêtre. */
@Directive({ selector: '[appReveal]' })
export class RevealDirective {
  /** Délai en secondes (utile pour étager plusieurs éléments voisins). */
  readonly appReveal = input<number | ''>(0);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const motion = inject(MotionService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      motion.load().then((m) => {
        if (!m) return;
        const tween = m.gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.8,
          delay: Number(this.appReveal()) || 0,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        });
        destroyRef.onDestroy(() => {
          tween.scrollTrigger?.kill();
          tween.kill();
        });
      });
    });
  }
}
