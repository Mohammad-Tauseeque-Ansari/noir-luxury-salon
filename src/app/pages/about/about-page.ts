import { Component, inject, OnInit } from '@angular/core';
import { AboutSectionComponent } from '../../components/about/about-section';
import { TeamSectionComponent } from '../../components/team/team-section';
import { WhyChooseUsComponent } from '../../components/shared/why-choose-us/why-choose-us';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [AboutSectionComponent, TeamSectionComponent, WhyChooseUsComponent],
  template: `
    <div class="page-hero">
      <div class="container">
        <span class="page-hero__label">Our Story</span>
        <h1>About N'OIR</h1>
        <p>The art of luxury beauty since 2018</p>
      </div>
    </div>
    <app-about-section />
    <app-why-choose-us />
    <app-team-section />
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
export class AboutPage implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.updateMeta({
      title: 'About Us',
      description: 'Learn about N\'OIR The Luxury Salon — our story, team, and commitment to excellence.',
      keywords: 'about N\'OIR, luxury salon Nagpur, salon team, salon story',
    });
  }
}
