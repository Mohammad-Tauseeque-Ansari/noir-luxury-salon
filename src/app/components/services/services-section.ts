import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LazyImageComponent } from '../shared/lazy-image/lazy-image';
import { Service } from '../../core/models';
import { SERVICES } from '../../core/data/salon.data';
import { fadeInStagger } from '../../core/animations/animations';

@Component({
  selector: 'app-services-section',
  standalone: true,
  imports: [RouterLink, LazyImageComponent],
  templateUrl: './services-section.html',
  styleUrl: './services-section.scss',
  animations: [fadeInStagger],
})
export class ServicesSectionComponent {
  @Input() showAll = false;
  @Input() services: Service[] = SERVICES;

  get displayedServices(): Service[] {
    return this.showAll ? this.services : this.services.slice(0, 8);
  }

  formatPrice(price: number): string {
    return `₹${price.toLocaleString('en-IN')}`;
  }
}
