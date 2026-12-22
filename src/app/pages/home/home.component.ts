import { Component, ElementRef, DestroyRef, afterNextRender, inject, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROJECTS } from '../../data/project.model';
import { SITE } from '../../data/site';
import { MotionService } from '../../core/motion.service';
import { RevealDirective } from '../../core/reveal.directive';
import { PerfStripComponent } from '../../shared/perf-strip.component';
import { ProjectCardComponent } from '../../shared/project-card.component';

@Component({
  selector: 'app-home',
  imports: [RouterLink, RevealDirective, PerfStripComponent, ProjectCardComponent],
  templateUrl: './home.component.html',
})
export class HomeComponent {
  protected readonly site = SITE;
  protected readonly total = PROJECTS.length;
  protected readonly categories = [...new Set(PROJECTS.map((p) => p.categorie).filter(Boolean))].join(' · ');
  protected readonly recent = PROJECTS.slice(0, 3);

  private readonly root = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly count = viewChild<ElementRef<HTMLElement>>('count');

  constructor() {
    const motion = inject(MotionService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      motion.load().then((m) => {
        if (!m) return;
        const { gsap } = m;
        const ctx = gsap.context(() => {
          const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
          // Le tampon « s'imprime » sur le dossier.
          tl.from('.stamp', { scale: 2.4, opacity: 0, rotation: 8, duration: 0.45, ease: 'back.out(2)' })
            .from('.hero .kicker', { opacity: 0, y: 10, duration: 0.4 }, '-=0.15')
            .from('.hero .title .line > span', { yPercent: 110, duration: 0.8, stagger: 0.12 }, '-=0.2')
            .from('.hero .lede, .hero .cta-row', { opacity: 0, y: 16, duration: 0.6, stagger: 0.1 }, '-=0.4')
            .from('.ledger-card', { opacity: 0, x: 40, rotation: 2, duration: 0.7 }, '-=0.7')
            .from('.ledger-card .row', { opacity: 0, x: 14, stagger: 0.08, duration: 0.4 }, '-=0.4');

          // Compteur « Entrées » façon registre.
          const el = this.count()?.nativeElement;
          if (el) {
            const state = { n: 0 };
            gsap.to(state, {
              n: this.total,
              duration: 1.2,
              delay: 0.9,
              ease: 'power1.out',
              onUpdate: () => (el.textContent = String(Math.round(state.n))),
            });
          }
        }, this.root.nativeElement);
        destroyRef.onDestroy(() => ctx.revert());
      });
    });
  }
}
