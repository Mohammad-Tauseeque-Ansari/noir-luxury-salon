import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { firstValueFrom } from 'rxjs';
import { AppointmentForm } from '../models';
import { CONTACT, SERVICES } from '../data/salon.data';
import { environment } from '../../../environments/environment';

export interface BookingNotificationResult {
  whatsappSent: boolean;
  emailSent: boolean;
  smsConfigured: boolean;
}

@Injectable({ providedIn: 'root' })
export class BookingService {
  private readonly http = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);

  /** Submit booking and notify salon via WhatsApp + optional email/SMS webhook */
  async notifySalon(data: AppointmentForm): Promise<BookingNotificationResult> {
    const result: BookingNotificationResult = {
      whatsappSent: false,
      emailSent: false,
      smsConfigured: !!environment.notifications.webhookUrl,
    };

    const message = this.buildSalonMessage(data);

    if (isPlatformBrowser(this.platformId)) {
      this.openWhatsAppToSalon(message);
      result.whatsappSent = true;
    }

    if (environment.notifications.web3formsAccessKey) {
      result.emailSent = await this.sendEmailNotification(data, message);
    }

    if (environment.notifications.webhookUrl) {
      await this.sendWebhookNotification(data, message);
    }

    return result;
  }

  /** Opens WhatsApp with pre-filled booking details — salon receives message when customer taps Send */
  openWhatsAppToSalon(message: string): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const url = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  buildSalonMessage(data: AppointmentForm): string {
    const serviceName = SERVICES.find(s => s.id === data.service)?.name ?? data.service;
    const lines = [
      '🌟 *New Appointment — N\'OIR The Luxury Salon*',
      '',
      `👤 *Name:* ${data.name}`,
      `📞 *Phone:* ${data.phone}`,
      `📧 *Email:* ${data.email}`,
      `💇 *Service:* ${serviceName}`,
      `📅 *Date:* ${this.formatDate(data.date)}`,
      `🕐 *Time:* ${data.time}`,
    ];

    if (data.notes?.trim()) {
      lines.push(`📝 *Notes:* ${data.notes.trim()}`);
    }

    lines.push('', '_Please confirm this appointment._');
    return lines.join('\n');
  }

  private formatDate(isoDate: string): string {
    if (!isoDate) return isoDate;
    return new Date(isoDate + 'T00:00:00').toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }

  /** Instant email to salon via Web3Forms (free, no backend needed) */
  private async sendEmailNotification(data: AppointmentForm, message: string): Promise<boolean> {
    try {
      const serviceName = SERVICES.find(s => s.id === data.service)?.name ?? data.service;
      await firstValueFrom(
        this.http.post('https://api.web3forms.com/submit', {
          access_key: environment.notifications.web3formsAccessKey,
          subject: `New Booking: ${data.name} — ${serviceName}`,
          from_name: "N'OIR Website",
          email: environment.notifications.salonEmail,
          message,
          name: data.name,
          phone: data.phone,
          customer_email: data.email,
          service: serviceName,
          date: data.date,
          time: data.time,
        }),
      );
      return true;
    } catch {
      return false;
    }
  }

  /** POST to your backend for MSG91 SMS or WhatsApp Business API */
  private async sendWebhookNotification(data: AppointmentForm, message: string): Promise<void> {
    try {
      await firstValueFrom(
        this.http.post(environment.notifications.webhookUrl, {
          type: 'appointment',
          salonPhone: CONTACT.phone,
          customer: data,
          message,
        }),
      );
    } catch {
      // Webhook failures are silent — WhatsApp fallback still works
    }
  }
}
