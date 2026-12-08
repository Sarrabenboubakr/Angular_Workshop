import { computed, Injectable, signal } from '@angular/core';
import { Conference } from '../models/conference';

@Injectable({ providedIn: 'root' })
export class ConferenceService {
  private readonly _conferences = signal<Conference[]>([
    {
      id: 1,
      title: 'Angular 21 Conference',
      description: 'Les nouveautés d’Angular 21 : signals, contrôle de flux natif et SSR.',
      date: new Date(2027, 10, 15),
      place: 'Tunis',
      maxParticipants: 100,
      nbParticipants: 75,
    },
    {
      id: 2,
      title: 'Signals Workshop',
      description: 'Atelier pratique sur la réactivité avec les signals.',
      date: new Date(2027, 10, 30),
      place: 'Ariana',
      maxParticipants: 50,
      nbParticipants: 44,
    },
    {
      id: 3,
      title: 'Web Conference',
      description: 'Panorama des tendances du développement web.',
      date: new Date(2027, 10, 20),
      place: 'Sousse',
      maxParticipants: 80,
      nbParticipants: 80,
    },
    {
      id: 4,
      title: 'Ancienne conférence',
      description: 'Conférence déjà passée : ne doit pas être affichée.',
      date: new Date(2025, 0, 10),
      place: 'Sfax',
      maxParticipants: 40,
      nbParticipants: 12,
    },
  ]);

  /** Lecture seule pour les composants : seul le service peut modifier */
  readonly conferences = this._conferences.asReadonly();

  /** Conférences à venir uniquement */
  readonly upcoming = computed(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return this._conferences().filter((c) => c.date >= today);
  });

  getById(id: number): Conference | undefined {
    return this._conferences().find((c) => c.id === id);
  }

  /** Ajoute un participant. Retourne true si l'opération a réussi. */
  addParticipant(id: number): boolean {
    const conf = this.getById(id);
    if (!conf || conf.nbParticipants >= conf.maxParticipants) {
      return false;
    }
    this._conferences.update((list) =>
      list.map((c) => (c.id === id ? { ...c, nbParticipants: c.nbParticipants + 1 } : c)),
    );
    return true;
  }

  /** Ajout : l'id est généré, aucun participant au départ */
  addConference(data: Omit<Conference, 'id' | 'nbParticipants'>): void {
    const nextId = Math.max(0, ...this._conferences().map((c) => c.id)) + 1;
    this._conferences.update((list) => [...list, { ...data, id: nextId, nbParticipants: 0 }]);
  }

  /** Modification : on garde l'id et le nombre de participants */
  updateConference(id: number, data: Omit<Conference, 'id' | 'nbParticipants'>): void {
    this._conferences.update((list) => list.map((c) => (c.id === id ? { ...c, ...data } : c)));
  }
}