import { Component, computed, effect, inject, input, untracked } from '@angular/core';
import { formatDate } from '@angular/common';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ConferenceService } from '../../services/conference-service';

/** Validateur personnalisé : la date ne doit pas être dans le passé */
const futureDate: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  if (!control.value) return null;
  const [y, m, d] = (control.value as string).split('-').map(Number);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(y, m - 1, d) < today ? { pastDate: true } : null;
};

@Component({
  selector: 'app-conference-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './conference-form.html',
  styleUrl: './conference-form.css',
})
export class ConferenceForm {
  private readonly fb = inject(FormBuilder);
  private readonly conferenceService = inject(ConferenceService);
  private readonly router = inject(Router);

  /** Présent dans l'URL en mode modification (edit-conference/:id) */
  id = input<string>();
  isEdit = computed(() => !!this.id());

  form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.required, Validators.minLength(10)]],
    date: ['', [Validators.required, futureDate]],
    place: ['', Validators.required],
    maxParticipants: [50, [Validators.required, Validators.min(1)]],
  });

  constructor() {
    // Mode modification : pré-remplir le formulaire avec la conférence existante
    effect(() => {
      const id = this.id();
      if (!id) return;
      const c = untracked(() => this.conferenceService.getById(Number(id)));
      if (c) {
        this.form.patchValue({
          title: c.title,
          description: c.description,
          date: formatDate(c.date, 'yyyy-MM-dd', 'en'),
          place: c.place,
          maxParticipants: c.maxParticipants,
        });
      }
    });
  }

  /** Raccourcis pour le template */
  get title() { return this.form.controls.title; }
  get description() { return this.form.controls.description; }
  get date() { return this.form.controls.date; }
  get place() { return this.form.controls.place; }
  get maxParticipants() { return this.form.controls.maxParticipants; }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();
    const [y, m, d] = v.date.split('-').map(Number);
    const data = { ...v, date: new Date(y, m - 1, d) };

    if (this.isEdit()) {
      this.conferenceService.updateConference(Number(this.id()), data);
    } else {
      this.conferenceService.addConference(data);
    }
    this.router.navigate(['/conferences']);
  }
}