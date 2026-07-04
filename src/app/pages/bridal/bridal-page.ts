import { Component, inject, OnInit } from '@angular/core';
import { BridalSectionComponent } from '../../components/shared/bridal-section/bridal-section';
import { BookingSectionComponent } from '../../components/booking/booking-section';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-bridal-page',
  standalone: true,
  imports: [BridalSectionComponent, BookingSectionComponent],
  template: `
    <div class="page-hero">
      <div class="container">
        <span class="page-hero__label">Your Special Day</span>
        <h1>Bridal Collection</h1>
        <p>Exquisite bridal packages for your perfect day</p>
      </div>
    </div>
    <app-bridal-section />
    <app-booking-section />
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
export class BridalPage implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.updateMeta({
      title: 'Bridal Collection',
      description: 'Premium bridal makeup and styling packages at N\'OIR The Luxury Salon.',
      keywords: 'bridal makeup, wedding salon, bridal package, Nagpur bridal',
    });
  }
}
