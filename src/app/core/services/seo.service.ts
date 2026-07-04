import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { isPlatformBrowser } from '@angular/common';
import { SeoMeta } from '../models';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly baseUrl = 'https://noirtheluxurysalon.com';
  private readonly defaultImage = `${this.baseUrl}/assets/images/hero.jpg`;

  updateMeta(seo: SeoMeta): void {
    const fullTitle = `${seo.title} | N'OIR The Luxury Salon`;

    this.title.setTitle(fullTitle);
    this.meta.updateTag({ name: 'description', content: seo.description });
    this.meta.updateTag({ name: 'keywords', content: seo.keywords });

    this.meta.updateTag({ property: 'og:title', content: fullTitle });
    this.meta.updateTag({ property: 'og:description', content: seo.description });
    this.meta.updateTag({ property: 'og:image', content: seo.image ?? this.defaultImage });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: "N'OIR The Luxury Salon" });

    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: fullTitle });
    this.meta.updateTag({ name: 'twitter:description', content: seo.description });

    if (isPlatformBrowser(this.platformId)) {
      this.injectStructuredData();
    }
  }

  private injectStructuredData(): void {
    const existing = document.getElementById('noir-structured-data');
    existing?.remove();

    const script = document.createElement('script');
    script.id = 'noir-structured-data';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BeautySalon',
      name: "N'OIR The Luxury Salon",
      description: 'Premium luxury salon offering hair, beauty, body, nails, and makeup services.',
      url: this.baseUrl,
      telephone: '+91-8855059100',
      email: 'hello@noirtheluxurysalon.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Shiv Arcade, Plot No. 22, Ganesh Nagar, Nandanvan',
        addressLocality: 'Nagpur',
        addressRegion: 'Maharashtra',
        postalCode: '440009',
        addressCountry: 'IN',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '09:00',
          closes: '21:00',
        },
      ],
      priceRange: '₹₹₹₹',
      image: this.defaultImage,
      sameAs: [
        'https://instagram.com/noirtheluxurysalon',
        'https://facebook.com/noirtheluxurysalon',
      ],
    });
    document.head.appendChild(script);
  }
}
