import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layouts/main-layout/main-layout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/home/home').then(m => m.HomePage),
        title: "N'OIR The Luxury Salon",
      },
      {
        path: 'about',
        loadComponent: () => import('./pages/about/about-page').then(m => m.AboutPage),
        title: "About | N'OIR The Luxury Salon",
      },
      {
        path: 'services',
        loadComponent: () => import('./pages/services/services-page').then(m => m.ServicesPage),
        title: "Services | N'OIR The Luxury Salon",
      },
      {
        path: 'gallery',
        loadComponent: () => import('./pages/gallery/gallery-page').then(m => m.GalleryPage),
        title: "Gallery | N'OIR The Luxury Salon",
      },
      {
        path: 'bridal',
        loadComponent: () => import('./pages/bridal/bridal-page').then(m => m.BridalPage),
        title: "Bridal | N'OIR The Luxury Salon",
      },
      {
        path: 'pricing',
        loadComponent: () => import('./pages/pricing/pricing-page').then(m => m.PricingPage),
        title: "Pricing | N'OIR The Luxury Salon",
      },
      {
        path: 'contact',
        loadComponent: () => import('./pages/contact/contact-page').then(m => m.ContactPage),
        title: "Contact | N'OIR The Luxury Salon",
      },
      {
        path: 'appointment',
        loadComponent: () => import('./pages/appointment/appointment-page').then(m => m.AppointmentPage),
        title: "Book Appointment | N'OIR The Luxury Salon",
      },
      {
        path: '**',
        redirectTo: '',
      },
    ],
  },
];
