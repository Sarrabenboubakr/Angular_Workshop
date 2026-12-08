import { Component, input, output, computed } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { Conference } from '../../models/conference';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-conference-details',
  imports: [DatePipe, UpperCasePipe, RouterLink],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
})
export class ConferenceDetails {
  /** Parent → enfant : la conférence sélectionnée */
  conference = input<Conference | null>(null);

  /** Enfant → parent : demande d'inscription */
  registered = output<number>();

  remaining = computed(() => {
    const c = this.conference();
    return c ? c.maxParticipants - c.nbParticipants : 0;
  });

  onRegister(): void {
    const c = this.conference();
    if (c && this.remaining() > 0) {
      this.registered.emit(c.id);
    }
  }
}