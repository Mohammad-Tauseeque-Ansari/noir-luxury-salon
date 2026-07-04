import { Component, inject, OnInit } from '@angular/core';
import { ContactSectionComponent } from '../../components/shared/contact-section/contact-section';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [ContactSectionComponent],
  template: `
    <div class="page-hero">
      <div class="container">
        <span class="page-hero__label">Get In Touch</span>
        <h1>Contact Us</h1>
        <p>We'd love to hear from you</p>
      </div>
    </div>
    <app-contact-section />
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
export class ContactPage implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.updateMeta({
      title: 'Contact',
      description: 'Contact N\'OIR The Luxury Salon — address, phone, email, and business hours.',
      keywords: 'contact salon, salon location Nagpur, book appointment',
    });
  }
}
