import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRICING } from '../../core/data/salon.data';
import { fadeInStagger } from '../../core/animations/animations';

@Component({
  selector: 'app-pricing-section',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './pricing-section.html',
  styleUrl: './pricing-section.scss',
  animations: [fadeInStagger],
})
export class PricingSectionComponent {
  readonly tiers = PRICING;

  formatPrice(price: number): string {
    return `₹${price.toLocaleString('en-IN')}`;
  }
}
