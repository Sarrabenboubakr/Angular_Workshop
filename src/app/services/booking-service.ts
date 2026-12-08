import { computed, inject, Injectable, signal } from '@angular/core';
import { ConferenceService } from './conference-service';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private readonly conferenceService = inject(ConferenceService);

  private readonly _bookedIds = signal<number[]>([]);
  readonly bookedIds = this._bookedIds.asReadonly();

  /** Conférences réservées, recalculées automatiquement */
  readonly bookedConferences = computed(() =>
    this.conferenceService.conferences().filter((c) => this._bookedIds().includes(c.id)),
  );

  /** Nombre de réservations, affiché dans la navbar */
  readonly count = computed(() => this._bookedIds().length);

  isBooked(id: number): boolean {
    return this._bookedIds().includes(id);
  }

  book(id: number): void {
    if (this.isBooked(id)) return;
    if (this.conferenceService.addParticipant(id)) {
      this._bookedIds.update((ids) => [...ids, id]);
    }
  }
}