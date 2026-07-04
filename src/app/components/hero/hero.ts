import { Component, inject, signal, PLATFORM_ID, HostListener, ElementRef, AfterViewInit, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { ScrollService } from '../../core/services/scroll.service';
import { IMAGES, VIDEOS } from '../../core/data/images';
import { textReveal, fadeIn } from '../../core/animations/animations';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  animations: [textReveal, fadeIn],
})
export class HeroComponent implements AfterViewInit {
  private readonly scrollService = inject(ScrollService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly el = inject(ElementRef);

  @ViewChild('heroVideo') heroVideoRef?: ElementRef<HTMLVideoElement>;

  readonly heroImage = IMAGES.hero;
  readonly heroVideoSrc = VIDEOS.hero;
  readonly parallaxY = signal(0);

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.updateParallax();
    this.playVideo();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.updateParallax();
  }

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(e: MouseEvent): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const el = this.el.nativeElement.querySelector('.hero__media');
    if (!el) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 10;
    el.style.transform = `scale(1.1) translate(${x}px, ${y}px)`;
  }

  private playVideo(): void {
    const video = this.heroVideoRef?.nativeElement;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {
      // Autoplay blocked — poster image remains visible
    });
  }

  private updateParallax(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.parallaxY.set(window.scrollY * 0.4);
  }

  scrollToServices(): void {
    this.scrollService.scrollTo('services');
  }
}
