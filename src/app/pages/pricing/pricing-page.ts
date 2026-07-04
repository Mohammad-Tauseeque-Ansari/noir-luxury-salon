import { Component, inject, OnInit } from '@angular/core';
import { PricingSectionComponent } from '../../components/pricing/pricing-section';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-pricing-page',
  standalone: true,
  imports: [PricingSectionComponent],
  template: `
    <div class="page-hero">
      <div class="container">
        <span class="page-hero__label">Membership</span>
        <h1>Pricing Packages</h1>
        <p>Exclusive membership tiers for the luxury connoisseur</p>
      </div>
    </div>
    <app-pricing-section />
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
export class PricingPage implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.updateMeta({
      title: 'Pricing',
      description: 'Silver, Gold, and Platinum membership packages at N\'OIR The Luxury Salon.',
      keywords: 'salon membership, pricing packages, luxury salon pricing',
    });
  }
}
