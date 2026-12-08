import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-confirmation',
  imports: [RouterLink],
  templateUrl: './confirmation.html',
  styleUrl: './confirmation.css',
})
export class Confirmation {
  private readonly conferenceService = inject(ConferenceService);

  id = input.required<string>();
  conference = computed(() => this.conferenceService.getById(Number(this.id())));
}