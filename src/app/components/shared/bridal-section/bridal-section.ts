import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LazyImageComponent } from '../lazy-image/lazy-image';
import { BRIDAL_PACKAGES } from '../../../core/data/salon.data';
import { fadeInStagger } from '../../../core/animations/animations';

@Component({
  selector: 'app-bridal-section',
  standalone: true,
  imports: [RouterLink, LazyImageComponent],
  templateUrl: './bridal-section.html',
  styleUrl: './bridal-section.scss',
  animations: [fadeInStagger],
})
export class BridalSectionComponent {
  readonly packages = BRIDAL_PACKAGES;

  formatPrice(price: number): string {
    return `₹${price.toLocaleString('en-IN')}`;
  }
}
