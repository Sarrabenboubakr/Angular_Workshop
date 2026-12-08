import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InscriptionConference } from './inscription-conference';

describe('InscriptionConference', () => {
  let component: InscriptionConference;
  let fixture: ComponentFixture<InscriptionConference>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InscriptionConference],
    }).compileComponents();

    fixture = TestBed.createComponent(InscriptionConference);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
