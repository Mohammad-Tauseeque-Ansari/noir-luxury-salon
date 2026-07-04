import {
  trigger,
  transition,
  style,
  animate,
  query,
  group,
  stagger,
  animateChild,
} from '@angular/animations';

export const fadeIn = trigger('fadeIn', [
  transition(':enter', [
    style({ opacity: 0, transform: 'translateY(20px)' }),
    animate('600ms cubic-bezier(0.22, 1, 0.36, 1)', style({ opacity: 1, transform: 'translateY(0)' })),
  ]),
]);

export const fadeInStagger = trigger('fadeInStagger', [
  transition('* => *', [
    query(':enter', [
      style({ opacity: 0, transform: 'translateY(30px)' }),
      stagger('80ms', [
        animate('600ms cubic-bezier(0.22, 1, 0.36, 1)', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
    ], { optional: true }),
  ]),
]);

export const scaleOnHover = trigger('scaleOnHover', [
  transition(':enter', [
    style({ opacity: 0, transform: 'scale(0.95)' }),
    animate('500ms cubic-bezier(0.22, 1, 0.36, 1)', style({ opacity: 1, transform: 'scale(1)' })),
  ]),
]);

export const textReveal = trigger('textReveal', [
  transition(':enter', [
    style({ clipPath: 'inset(0 100% 0 0)', opacity: 0 }),
    animate('800ms cubic-bezier(0.22, 1, 0.36, 1)', style({ clipPath: 'inset(0 0 0 0)', opacity: 1 })),
  ]),
]);

export const routeTransition = trigger('routeTransition', [
  transition('* <=> *', [
    query(':enter, :leave', [
      style({ position: 'absolute', width: '100%', top: 0, left: 0 }),
    ], { optional: true }),
    group([
      query(':leave', [
        animate('400ms cubic-bezier(0.22, 1, 0.36, 1)', style({ opacity: 0, transform: 'translateY(-20px)' })),
      ], { optional: true }),
      query(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('400ms 100ms cubic-bezier(0.22, 1, 0.36, 1)', style({ opacity: 1, transform: 'translateY(0)' })),
      ], { optional: true }),
    ]),
  ]),
]);

export const slideInLeft = trigger('slideInLeft', [
  transition(':enter', [
    style({ opacity: 0, transform: 'translateX(-40px)' }),
    animate('700ms cubic-bezier(0.22, 1, 0.36, 1)', style({ opacity: 1, transform: 'translateX(0)' })),
  ]),
]);

export const slideInRight = trigger('slideInRight', [
  transition(':enter', [
    style({ opacity: 0, transform: 'translateX(40px)' }),
    animate('700ms cubic-bezier(0.22, 1, 0.36, 1)', style({ opacity: 1, transform: 'translateX(0)' })),
  ]),
]);

export const carouselSlide = trigger('carouselSlide', [
  transition(':increment', [
    style({ opacity: 0, transform: 'translateX(50px)' }),
    animate('500ms cubic-bezier(0.22, 1, 0.36, 1)', style({ opacity: 1, transform: 'translateX(0)' })),
  ]),
  transition(':decrement', [
    style({ opacity: 0, transform: 'translateX(-50px)' }),
    animate('500ms cubic-bezier(0.22, 1, 0.36, 1)', style({ opacity: 1, transform: 'translateX(0)' })),
  ]),
]);

export const expandCollapse = trigger('expandCollapse', [
  transition(':enter', [
    style({ height: 0, opacity: 0 }),
    animate('300ms ease-out', style({ height: '*', opacity: 1 })),
  ]),
  transition(':leave', [
    animate('300ms ease-in', style({ height: 0, opacity: 0 })),
  ]),
]);

export const listAnimation = trigger('listAnimation', [
  transition('* => *', [
    query(':enter', [
      style({ opacity: 0, transform: 'scale(0.9)' }),
      stagger(60, animate('400ms ease-out', style({ opacity: 1, transform: 'scale(1)' }))),
    ], { optional: true }),
  ]),
]);

export const pageAnimations = [
  fadeIn,
  fadeInStagger,
  scaleOnHover,
  textReveal,
  routeTransition,
  slideInLeft,
  slideInRight,
  carouselSlide,
  expandCollapse,
  listAnimation,
];
