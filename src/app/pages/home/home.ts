import { Component, inject, OnInit } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero';
import { AboutSectionComponent } from '../../components/about/about-section';
import { ServicesSectionComponent } from '../../components/services/services-section';
import { WhyChooseUsComponent } from '../../components/shared/why-choose-us/why-choose-us';
import { GallerySectionComponent } from '../../components/gallery/gallery-section';
import { BridalSectionComponent } from '../../components/shared/bridal-section/bridal-section';
import { TeamSectionComponent } from '../../components/team/team-section';
import { TestimonialsSectionComponent } from '../../components/testimonials/testimonials-section';
import { InstagramSectionComponent } from '../../components/shared/instagram-section/instagram-section';
import { PricingSectionComponent } from '../../components/pricing/pricing-section';
import { BookingSectionComponent } from '../../components/booking/booking-section';
import { ContactSectionComponent } from '../../components/shared/contact-section/contact-section';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    AboutSectionComponent,
    ServicesSectionComponent,
    WhyChooseUsComponent,
    GallerySectionComponent,
    BridalSectionComponent,
    TeamSectionComponent,
    TestimonialsSectionComponent,
    InstagramSectionComponent,
    PricingSectionComponent,
    BookingSectionComponent,
    ContactSectionComponent,
  ],
  template: `
    <app-hero />
    <app-about-section />
    <app-services-section />
    <app-why-choose-us />
    <app-gallery-section />
    <app-bridal-section />
    <app-team-section />
    <app-testimonials-section />
    <app-instagram-section />
    <app-pricing-section />
    <app-booking-section />
    <app-contact-section />
  `,
})
export class HomePage implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.updateMeta({
      title: 'Home',
      description: "N'OIR The Luxury Salon — Premium hair, beauty, body, nails & makeup services in Nagpur. Book your luxury experience today.",
      keywords: 'luxury salon, hair salon, bridal makeup, Nagpur salon, N\'OIR, premium grooming',
    });
  }
}
