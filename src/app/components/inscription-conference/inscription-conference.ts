import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { ConferenceService } from '../../services/conference-service';
import { BookingService } from '../../services/booking-service';

@Component({
  selector: 'app-inscription-conference',
  imports: [RouterLink, DatePipe, UpperCasePipe],
  templateUrl: './inscription-conference.html',
  styleUrl: './inscription-conference.css',
})
export class InscriptionConference {
  private readonly conferenceService = inject(ConferenceService);
  private readonly bookingService = inject(BookingService);
  private readonly router = inject(Router);

  /** Reçu depuis l'URL grâce à withComponentInputBinding() (toujours une string) */
  id = input.required<string>();

  conference = computed(() => this.conferenceService.getById(Number(this.id())));

  remaining = computed(() => {
    const c = this.conference();
    return c ? c.maxParticipants - c.nbParticipants : 0;
  });

  alreadyBooked = computed(() => this.bookingService.isBooked(Number(this.id())));

  confirm(): void {
    const c = this.conference();
    if (!c || this.remaining() === 0 || this.alreadyBooked()) return;

    this.bookingService.book(c.id);
    // Redirection automatique après une inscription réussie
    this.router.navigate(['/confirmation', c.id]);
  }
}