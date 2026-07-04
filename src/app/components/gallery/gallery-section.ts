import { Component, signal } from '@angular/core';
import { LazyImageComponent } from '../shared/lazy-image/lazy-image';
import { GalleryItem } from '../../core/models';
import { GALLERY } from '../../core/data/salon.data';
import { listAnimation } from '../../core/animations/animations';

type GalleryFilter = 'all' | GalleryItem['category'];

@Component({
  selector: 'app-gallery-section',
  standalone: true,
  imports: [LazyImageComponent],
  templateUrl: './gallery-section.html',
  styleUrl: './gallery-section.scss',
  animations: [listAnimation],
})
export class GallerySectionComponent {
  readonly gallery = GALLERY;
  readonly activeFilter = signal<GalleryFilter>('all');
  readonly lightboxItem = signal<GalleryItem | null>(null);

  readonly filters: { label: string; value: GalleryFilter }[] = [
    { label: 'All', value: 'all' },
    { label: 'Hair', value: 'hair' },
    { label: 'Makeup', value: 'makeup' },
    { label: 'Bridal', value: 'bridal' },
    { label: 'Nails', value: 'nails' },
    { label: 'Facial', value: 'facial' },
  ];

  get filteredGallery(): GalleryItem[] {
    const filter = this.activeFilter();
    return filter === 'all' ? this.gallery : this.gallery.filter(g => g.category === filter);
  }

  setFilter(value: GalleryFilter): void {
    this.activeFilter.set(value);
  }

  openLightbox(item: GalleryItem): void {
    this.lightboxItem.set(item);
    document.body.style.overflow = 'hidden';
  }

  closeLightbox(): void {
    this.lightboxItem.set(null);
    document.body.style.overflow = '';
  }
}
