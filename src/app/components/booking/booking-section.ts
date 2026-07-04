import { Component, inject, signal, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { SERVICES } from '../../core/data/salon.data';
import { BookingService } from '../../core/services/booking.service';
import { fadeIn } from '../../core/animations/animations';

@Component({
  selector: 'app-booking-section',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './booking-section.html',
  styleUrl: './booking-section.scss',
  animations: [fadeIn],
})
export class BookingSectionComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly bookingService = inject(BookingService);

  readonly services = SERVICES;
  readonly submitted = signal(false);
  readonly success = signal(false);
  readonly sending = signal(false);
  readonly whatsappOpened = signal(false);

  readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    phone: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
    email: ['', [Validators.required, Validators.email]],
    service: ['', Validators.required],
    date: ['', Validators.required],
    time: ['', Validators.required],
    notes: [''],
  });

  readonly timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM',
    '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM',
  ];

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['service']) {
        this.form.patchValue({ service: params['service'] });
      }
    });
  }

  async onSubmit(): Promise<void> {
    this.submitted.set(true);
    if (this.form.invalid || this.sending()) return;

    this.sending.set(true);
    const formData = this.form.getRawValue();

    try {
      const result = await this.bookingService.notifySalon({
        name: formData.name!,
        phone: formData.phone!,
        email: formData.email!,
        service: formData.service!,
        date: formData.date!,
        time: formData.time!,
        notes: formData.notes ?? '',
      });

      this.whatsappOpened.set(result.whatsappSent);
      this.success.set(true);
      this.form.reset();
      this.submitted.set(false);
    } finally {
      this.sending.set(false);
    }
  }

  isInvalid(field: string): boolean {
    const control = this.form.get(field);
    return !!(control && control.invalid && (control.touched || this.submitted()));
  }
}
