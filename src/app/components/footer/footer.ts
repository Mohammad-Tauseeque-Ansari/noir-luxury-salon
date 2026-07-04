import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT, NAV_LINKS, SERVICES } from '../../core/data/salon.data';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class FooterComponent {
  readonly contact = CONTACT;
  readonly navLinks = NAV_LINKS;
  readonly services = SERVICES.slice(0, 6);
  readonly year = new Date().getFullYear();
}
