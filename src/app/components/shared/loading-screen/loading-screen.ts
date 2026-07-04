import { Component, signal, PLATFORM_ID, inject, OnInit, DestroyRef } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-loading-screen',
  standalone: true,
  template: `
    @if (visible()) {
      <div class="loading-screen" role="status" aria-label="Loading">
        <div class="loading-screen__content">
          <div class="loading-screen__logo">
            <span class="loading-screen__brand">N'OIR</span>
            <span class="loading-screen__tagline">The Luxury Salon</span>
          </div>
          <div class="loading-screen__bar">
            <div class="loading-screen__progress" [style.width.%]="progress()"></div>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .loading-screen {
      position: fixed;
      inset: 0;
      z-index: 10000;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #0d0d0d;
      transition: opacity 0.8s ease, visibility 0.8s ease;

      &__content { text-align: center; }

      &__brand {
        display: block;
        font-family: var(--font-heading);
        font-size: clamp(2.5rem, 6vw, 4rem);
        color: #fff;
        letter-spacing: 0.3em;
        margin-bottom: 0.5rem;
      }

      &__tagline {
        display: block;
        font-family: var(--font-body);
        font-size: 0.75rem;
        letter-spacing: 0.25em;
        text-transform: uppercase;
        color: #c8a96a;
        margin-bottom: 2.5rem;
      }

      &__bar {
        width: 200px;
        height: 2px;
        background: rgba(255,255,255,0.1);
        margin-inline: auto;
        overflow: hidden;
      }

      &__progress {
        height: 100%;
        background: linear-gradient(90deg, #c8a96a, #d4bc8a);
        transition: width 0.3s ease;
      }
    }
  `],
})
export class LoadingScreenComponent implements OnInit {
  readonly visible = signal(true);
  readonly progress = signal(0);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      this.visible.set(false);
      return;
    }

    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 15;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setTimeout(() => this.visible.set(false), 400);
      }
      this.progress.set(Math.min(p, 100));
    }, 150);

    this.destroyRef.onDestroy(() => clearInterval(interval));
  }
}
