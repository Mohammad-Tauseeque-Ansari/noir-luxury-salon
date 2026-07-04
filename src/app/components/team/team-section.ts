import { Component } from '@angular/core';
import { LazyImageComponent } from '../shared/lazy-image/lazy-image';
import { TEAM } from '../../core/data/salon.data';
import { fadeInStagger } from '../../core/animations/animations';

@Component({
  selector: 'app-team-section',
  standalone: true,
  imports: [LazyImageComponent],
  templateUrl: './team-section.html',
  styleUrl: './team-section.scss',
  animations: [fadeInStagger],
})
export class TeamSectionComponent {
  readonly team = TEAM;
}
