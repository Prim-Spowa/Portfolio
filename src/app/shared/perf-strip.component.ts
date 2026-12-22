import { Component, ElementRef, DestroyRef, afterNextRender, inject, input } from '@angular/core';
import { MotionService } from '../core/motion.service';

/** Bande perforée entre deux sections ; les perforations défilent légèrement avec le scroll. */
@Component({
  selector: 'app-perf-strip',
  host: { class: 'perf', '[class.flip]': 'flip()', 'aria-hidden': 'true' },
  template: '',
})
export class PerfStripComponent {
  readonly flip = input(false);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const motion = inject(MotionService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      motion.load().then((m) => {
        if (!m) return;
        const tween = m.gsap.to(el, {
          backgroundPositionX: '+=264px',
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        });
        destroyRef.onDestroy(() => {
          tween.scrollTrigger?.kill();
          tween.kill();
        });
      });
    });
  }
}
