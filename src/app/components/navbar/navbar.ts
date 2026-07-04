import { Component, inject, signal, HostListener, PLATFORM_ID } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { ThemeService } from '../../core/services/theme.service';
import { ScrollService } from '../../core/services/scroll.service';
import { NAV_LINKS, MEGA_MENU } from '../../core/data/salon.data';
import { fadeIn } from '../../core/animations/animations';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  animations: [fadeIn],
})
export class NavbarComponent {
  readonly themeService = inject(ThemeService);
  readonly scrollService = inject(ScrollService);
  private readonly platformId = inject(PLATFORM_ID);

  readonly navLinks = NAV_LINKS;
  readonly megaMenu = MEGA_MENU;
  readonly mobileOpen = signal(false);
  readonly megaOpen = signal(false);

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.mobileOpen.set(false);
    this.megaOpen.set(false);
  }

  toggleMobile(): void {
    this.mobileOpen.update(v => !v);
  }

  toggleMega(): void {
    this.megaOpen.update(v => !v);
  }

  closeAll(): void {
    this.mobileOpen.set(false);
    this.megaOpen.set(false);
  }

  scrollToSection(id: string): void {
    this.closeAll();
    if (isPlatformBrowser(this.platformId)) {
      this.scrollService.scrollTo(id);
    }
  }
}
