import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conference';
import { ConferenceDetails } from '../conference-details/conference-details';
import { ConferenceService } from '../../services/conference-service';
import { BookingService } from '../../services/booking-service';
import { RouterLink, RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, NgClass, UpperCasePipe, DatePipe, ConferenceDetails, RouterLink, RouterOutlet],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  private readonly conferenceService = inject(ConferenceService);
  readonly bookingService = inject(BookingService);

  /** État propre à l'affichage */
  searchTerm = signal('');
  selectedId = signal<number | null>(null);

  /** Données venant du service */
  upcoming = this.conferenceService.upcoming;

  filtered = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    return this.upcoming().filter((c) => c.title.toLowerCase().includes(term));
  });

  selected = computed(
    () => this.conferenceService.conferences().find((c) => c.id === this.selectedId()) ?? null,
  );

  remaining(c: Conference): number {
    return c.maxParticipants - c.nbParticipants;
  }

  /** vert : places disponibles ; orange : moins de 10 places ; rouge : complet */
  buttonClass(c: Conference): string {
    const left = this.remaining(c);
    if (left <= 0) return 'btn-red';
    if (left < 10) return 'btn-orange';
    return 'btn-green';
  }

  register(id: number): void {
    this.bookingService.book(id);
  }

  select(id: number): void {
    this.selectedId.set(id);
  }
}