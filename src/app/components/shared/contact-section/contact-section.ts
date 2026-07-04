import { Component, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { CONTACT, BUSINESS_HOURS } from '../../../core/data/salon.data';
import { fadeIn } from '../../../core/animations/animations';

@Component({
  selector: 'app-contact-section',
  standalone: true,
  templateUrl: './contact-section.html',
  styleUrl: './contact-section.scss',
  animations: [fadeIn],
})
export class ContactSectionComponent {
  private readonly sanitizer = inject(DomSanitizer);

  readonly contact = CONTACT;
  readonly hours = BUSINESS_HOURS;
  readonly mapUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(CONTACT.mapEmbed);
}
