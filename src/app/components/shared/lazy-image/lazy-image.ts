import { Component, Input, signal, PLATFORM_ID, inject, ElementRef, AfterViewInit } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-lazy-image',
  standalone: true,
  template: `
    <div class="lazy-image" [class.loaded]="loaded()" [style.aspect-ratio]="aspectRatio">
      @if (!loaded()) {
        <div class="lazy-image__skeleton" aria-hidden="true"></div>
      }
      <img
        [src]="loaded() ? src : ''"
        [attr.data-src]="src"
        [alt]="alt"
        [loading]="loading"
        (load)="onLoad()"
        [class.visible]="loaded()"
      />
    </div>
  `,
  styles: [`
    .lazy-image {
      position: relative;
      overflow: hidden;
      background: var(--color-bg-alt);

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: 0;
        transition: opacity 0.6s ease;

        &.visible { opacity: 1; }
      }

      &__skeleton {
        position: absolute;
        inset: 0;
        background: linear-gradient(90deg, var(--color-bg-alt) 25%, var(--color-secondary) 50%, var(--color-bg-alt) 75%);
        background-size: 200% 100%;
        animation: shimmer 1.5s infinite;
      }
    }
  `],
})
export class LazyImageComponent implements AfterViewInit {
  @Input({ required: true }) src!: string;
  @Input({ required: true }) alt!: string;
  @Input() aspectRatio = '4/3';
  @Input() loading: 'lazy' | 'eager' = 'lazy';

  readonly loaded = signal(false);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly el = inject(ElementRef);

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      this.loaded.set(true);
      return;
    }

    const img = this.el.nativeElement.querySelector('img');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          img.src = this.src;
          observer.disconnect();
        }
      }, { rootMargin: '200px' });
      observer.observe(img);
    } else {
      img.src = this.src;
    }
  }

  onLoad(): void {
    this.loaded.set(true);
  }
}
