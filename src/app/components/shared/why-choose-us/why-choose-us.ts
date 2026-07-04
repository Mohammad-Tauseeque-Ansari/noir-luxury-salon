import { Component } from '@angular/core';
import { WHY_CHOOSE_US } from '../../../core/data/salon.data';
import { fadeInStagger } from '../../../core/animations/animations';

@Component({
  selector: 'app-why-choose-us',
  standalone: true,
  templateUrl: './why-choose-us.html',
  styleUrl: './why-choose-us.scss',
  animations: [fadeInStagger],
})
export class WhyChooseUsComponent {
  readonly items = WHY_CHOOSE_US;
}
