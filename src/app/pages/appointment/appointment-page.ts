import { Component, inject, OnInit } from '@angular/core';
import { BookingSectionComponent } from '../../components/booking/booking-section';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-appointment-page',
  standalone: true,
  imports: [BookingSectionComponent],
  template: `
    <div class="page-hero">
      <div class="container">
        <span class="page-hero__label">Reserve</span>
        <h1>Book Appointment</h1>
        <p>Schedule your luxury experience</p>
      </div>
    </div>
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
export class AppointmentPage implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.updateMeta({
      title: 'Book Appointment',
      description: 'Book your appointment at N\'OIR The Luxury Salon online.',
      keywords: 'book salon appointment, online booking, luxury salon appointment',
    });
  }
}
