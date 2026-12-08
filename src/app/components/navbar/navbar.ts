import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ConferenceService } from '../../services/conference-service';
import { BookingService } from '../../services/booking-service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private readonly conferenceService = inject(ConferenceService);
  private readonly bookingService = inject(BookingService);

  links = signal([
    { name: 'Conférences', path: 'conferences' },
    { name: 'Amis', path: 'friends' },
    { name: 'Notifications', path: 'notifications' },
    { name: 'Ajouter une conférence', path: 'add-conference' },
    { name: 'Profil', path: 'profile' },
  ]);

  /** Nombre de conférences à venir (signal du ConferenceService) */
  upcoming = this.conferenceService.upcoming;

  /** Nombre de réservations (signal du BookingService) */
  reservations = this.bookingService.count;
}