import { Component, ElementRef, DestroyRef, afterNextRender, inject, viewChild } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { SITE } from './data/site';
import { MotionService } from './core/motion.service';
import { SealComponent } from './shared/seal.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, SealComponent],
  templateUrl: './app.html',
})
export class App {
  protected readonly site = SITE;
  protected readonly year = new Date().getFullYear();
  private readonly progress = viewChild<ElementRef<HTMLElement>>('progress');

  constructor() {
    const motion = inject(MotionService);
    const destroyRef = inject(DestroyRef);

    // Barre de progression de lecture (laiton) liée au scroll de la page.
    afterNextRender(() => {
      motion.load().then((m) => {
        const bar = this.progress()?.nativeElement;
        if (!m || !bar) return;
        const tween = m.gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: { start: 0, end: 'max', scrub: 0.2 },
          },
        );
        destroyRef.onDestroy(() => {
          tween.scrollTrigger?.kill();
          tween.kill();
        });
      });
    });
  }
}
