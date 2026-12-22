import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import type { gsap as Gsap } from 'gsap';
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger';

export interface Motion {
  gsap: typeof Gsap;
  ScrollTrigger: typeof ScrollTriggerType;
}

/**
 * Point d'entrée unique des animations JS.
 * - GSAP est chargé à la demande (chunk séparé) : il n'alourdit pas le bundle initial.
 * - Rien ne tourne côté serveur (prérendu) ni si l'utilisateur demande moins d'animations
 *   (`prefers-reduced-motion`) : `load()` renvoie alors `null` et le contenu reste visible tel quel.
 */
@Injectable({ providedIn: 'root' })
export class MotionService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private lib?: Promise<Motion>;

  get enabled(): boolean {
    return this.isBrowser && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  load(): Promise<Motion | null> {
    if (!this.enabled) return Promise.resolve(null);
    this.lib ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        gsap.registerPlugin(ScrollTrigger);
        return { gsap, ScrollTrigger };
      },
    );
    return this.lib;
  }
}
