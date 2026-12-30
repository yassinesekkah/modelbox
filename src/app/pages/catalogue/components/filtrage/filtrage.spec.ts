import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Filtrage } from './filtrage';

describe('Filtrage', () => {
  let component: Filtrage;
  let fixture: ComponentFixture<Filtrage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Filtrage],
    }).compileComponents();

    fixture = TestBed.createComponent(Filtrage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
