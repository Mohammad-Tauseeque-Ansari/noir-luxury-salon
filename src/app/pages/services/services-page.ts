import { Component, inject, OnInit } from '@angular/core';
import { ServicesSectionComponent } from '../../components/services/services-section';
import { SeoService } from '../../core/services/seo.service';
import { SERVICES } from '../../core/data/salon.data';

@Component({
  selector: 'app-services-page',
  standalone: true,
  imports: [ServicesSectionComponent],
  template: `
    <div class="page-hero">
      <div class="container">
        <span class="page-hero__label">Our Offerings</span>
        <h1>Luxury Services</h1>
        <p>Discover our complete range of premium treatments</p>
      </div>
    </div>
    <app-services-section [showAll]="true" [services]="services" />
  `,
  styles: [`
    .page-hero {
      padding: calc(var(--navbar-height) + 4rem) 0 3rem;
      text-align: center;
      background: var(--color-bg-alt);

      &__label {
        font-size: 0.75rem;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: var(--color-gold);
      }

      h1 {
        font-family: var(--font-heading);
        font-size: clamp(2rem, 4vw, 3rem);
        margin: 0.75rem 0;
      }

      p { color: var(--color-text-muted); }
    }
  `],
})
export class ServicesPage implements OnInit {
  private readonly seo = inject(SeoService);
  readonly services = SERVICES;

  ngOnInit(): void {
    this.seo.updateMeta({
      title: 'Services',
      description: 'Explore luxury hair, beauty, nail, and grooming services at N\'OIR The Luxury Salon.',
      keywords: 'hair cut, hair spa, bridal makeup, facial, nail art, keratin, salon services',
    });
  }
}
