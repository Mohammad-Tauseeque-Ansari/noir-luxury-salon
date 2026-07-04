import { Component, signal, DestroyRef, inject, PLATFORM_ID, OnInit } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TESTIMONIALS } from '../../core/data/salon.data';
import { carouselSlide } from '../../core/animations/animations';

@Component({
  selector: 'app-testimonials-section',
  standalone: true,
  templateUrl: './testimonials-section.html',
  styleUrl: './testimonials-section.scss',
  animations: [carouselSlide],
})
export class TestimonialsSectionComponent implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  readonly testimonials = TESTIMONIALS;
  readonly currentIndex = signal(0);

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const interval = setInterval(() => this.next(), 5000);
    this.destroyRef.onDestroy(() => clearInterval(interval));
  }

  get current(): typeof TESTIMONIALS[0] {
    return this.testimonials[this.currentIndex()];
  }

  next(): void {
    this.currentIndex.update(i => (i + 1) % this.testimonials.length);
  }

  prev(): void {
    this.currentIndex.update(i => (i - 1 + this.testimonials.length) % this.testimonials.length);
  }

  goTo(index: number): void {
    this.currentIndex.set(index);
  }

  stars(rating: number): number[] {
    return Array(rating).fill(0);
  }
}
