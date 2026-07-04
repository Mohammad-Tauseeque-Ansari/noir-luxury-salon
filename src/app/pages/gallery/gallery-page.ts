import { Component, inject, OnInit } from '@angular/core';
import { GallerySectionComponent } from '../../components/gallery/gallery-section';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-gallery-page',
  standalone: true,
  imports: [GallerySectionComponent],
  template: `
    <div class="page-hero">
      <div class="container">
        <span class="page-hero__label">Portfolio</span>
        <h1>Gallery</h1>
        <p>Witness the artistry of our master stylists</p>
      </div>
    </div>
    <app-gallery-section />
  `,
  styles: [`
    .page-hero {
      padding: calc(var(--navbar-height) + 4rem) 0 3rem;
      text-align: center;
      background: var(--color-bg-alt);
      &__label { font-size: 0.75rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--color-gold); }
      h1 { font-family: var(--font-heading); font-size: clamp(2rem, 4vw, 3rem); margin: 0.75rem 0; }
      p { color: var(--color-text-muted); }
    }
  `],
})
export class GalleryPage implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.updateMeta({
      title: 'Gallery',
      description: 'Before & after transformations from N\'OIR The Luxury Salon.',
      keywords: 'salon gallery, hair transformation, bridal looks, before after',
    });
  }
}
