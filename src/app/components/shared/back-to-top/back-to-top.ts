import { Component, inject, signal, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ScrollService } from '../../../core/services/scroll.service';

@Component({
  selector: 'app-back-to-top',
  standalone: true,
  template: `
    @if (visible()) {
      <button class="back-to-top" (click)="scrollToTop()" aria-label="Back to top">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 19V5M5 12l7-7 7 7"/>
        </svg>
      </button>
    }
  `,
  styles: [`
    .back-to-top {
      position: fixed;
      bottom: 7rem;
      right: 1.5rem;
      z-index: 998;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 1px solid rgba(200, 169, 106, 0.3);
      background: rgba(13, 13, 13, 0.9);
      color: #c8a96a;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      backdrop-filter: blur(10px);
      transition: all 0.3s ease;
      animation: fadeIn 0.3s ease;

      &:hover {
        background: #c8a96a;
        color: #0d0d0d;
        transform: translateY(-3px);
        box-shadow: 0 8px 25px rgba(200, 169, 106, 0.4);
      }
    }
  `],
})
export class BackToTopComponent {
  private readonly scrollService = inject(ScrollService);
  private readonly platformId = inject(PLATFORM_ID);
  readonly visible = signal(false);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      window.addEventListener('scroll', () => {
        this.visible.set(window.scrollY > 500);
      }, { passive: true });
    }
  }

  scrollToTop(): void {
    this.scrollService.scrollToTop();
  }
}
