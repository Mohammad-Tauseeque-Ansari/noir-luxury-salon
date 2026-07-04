import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../../components/navbar/navbar';
import { FooterComponent } from '../../components/footer/footer';
import { ScrollProgressComponent } from '../../components/shared/scroll-progress/scroll-progress';
import { BackToTopComponent } from '../../components/shared/back-to-top/back-to-top';
import { FloatingButtonsComponent } from '../../components/shared/floating-buttons/floating-buttons';
import { LoadingScreenComponent } from '../../components/shared/loading-screen/loading-screen';
import { ScrollService } from '../../core/services/scroll.service';
import { routeTransition } from '../../core/animations/animations';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    NavbarComponent,
    FooterComponent,
    ScrollProgressComponent,
    BackToTopComponent,
    FloatingButtonsComponent,
    LoadingScreenComponent,
  ],
  template: `
    <app-loading-screen />
    <app-scroll-progress />
    <app-navbar />
    <main [@routeTransition]="outlet.isActivated ? outlet.activatedRoute : ''">
      <router-outlet #outlet="outlet" />
    </main>
    <app-footer />
    <app-back-to-top />
    <app-floating-buttons />
  `,
  styles: [`
    main {
      min-height: 100vh;
      position: relative;
    }
  `],
  animations: [routeTransition],
})
export class MainLayoutComponent implements OnInit {
  private readonly scrollService = inject(ScrollService);

  ngOnInit(): void {
    this.scrollService.init();
  }
}
