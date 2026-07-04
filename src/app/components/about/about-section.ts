import { Component, signal, PLATFORM_ID, inject, AfterViewInit, DestroyRef } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { LazyImageComponent } from '../shared/lazy-image/lazy-image';
import { SALON_INFO, STATISTICS } from '../../core/data/salon.data';
import { IMAGES as IMG } from '../../core/data/images';
import { fadeIn, slideInLeft, slideInRight } from '../../core/animations/animations';

@Component({
  selector: 'app-about-section',
  standalone: true,
  imports: [LazyImageComponent],
  templateUrl: './about-section.html',
  styleUrl: './about-section.scss',
  animations: [fadeIn, slideInLeft, slideInRight],
})
export class AboutSectionComponent implements AfterViewInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  readonly info = SALON_INFO;
  readonly stats = STATISTICS;
  readonly images = [IMG.reception, IMG.styling4, IMG.terrace];
  readonly counters = signal<number[]>([0, 0, 0]);

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      this.counters.set(this.stats.map(s => s.value));
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        this.animateCounters();
        observer.disconnect();
      }
    }, { threshold: 0.3 });

    const el = document.getElementById('about-stats');
    if (el) observer.observe(el);
    this.destroyRef.onDestroy(() => observer.disconnect());
  }

  private animateCounters(): void {
    this.stats.forEach((stat, i) => {
      const duration = 2000;
      const start = performance.now();
      const target = stat.value;

      const step = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        this.counters.update(arr => {
          const next = [...arr];
          next[i] = Math.floor(eased * target);
          return next;
        });
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }
}
