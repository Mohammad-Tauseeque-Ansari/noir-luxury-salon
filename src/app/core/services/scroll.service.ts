import { Injectable, signal, PLATFORM_ID, inject, DestroyRef } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class ScrollService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  readonly scrollProgress = signal(0);
  readonly isScrolled = signal(false);

  init(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const onScroll = (): void => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      this.scrollProgress.set(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
      this.isScrolled.set(scrollTop > 50);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    this.destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));
  }

  scrollTo(elementId: string): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const el = document.getElementById(elementId);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  scrollToTop(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
