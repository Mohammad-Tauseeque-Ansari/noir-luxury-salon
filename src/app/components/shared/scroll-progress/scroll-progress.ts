import { Component, inject } from '@angular/core';
import { ScrollService } from '../../../core/services/scroll.service';

@Component({
  selector: 'app-scroll-progress',
  standalone: true,
  template: `
    <div class="scroll-progress" role="progressbar" [attr.aria-valuenow]="scrollService.scrollProgress()" aria-valuemin="0" aria-valuemax="100">
      <div class="scroll-progress__bar" [style.width.%]="scrollService.scrollProgress()"></div>
    </div>
  `,
  styles: [`
    .scroll-progress {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 3px;
      z-index: 9999;
      background: transparent;

      &__bar {
        height: 100%;
        background: linear-gradient(90deg, #c8a96a, #d4bc8a, #c8a96a);
        transition: width 0.1s linear;
        box-shadow: 0 0 10px rgba(200, 169, 106, 0.5);
      }
    }
  `],
})
export class ScrollProgressComponent {
  readonly scrollService = inject(ScrollService);
}
