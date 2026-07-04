import { Component } from '@angular/core';
import { LazyImageComponent } from '../lazy-image/lazy-image';
import { INSTAGRAM } from '../../../core/data/salon.data';
import { fadeInStagger } from '../../../core/animations/animations';

@Component({
  selector: 'app-instagram-section',
  standalone: true,
  imports: [LazyImageComponent],
  templateUrl: './instagram-section.html',
  styleUrl: './instagram-section.scss',
  animations: [fadeInStagger],
})
export class InstagramSectionComponent {
  readonly posts = INSTAGRAM;
}
