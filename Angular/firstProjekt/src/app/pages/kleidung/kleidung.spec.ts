import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Kleidung } from './kleidung';

describe('Kleidung', () => {
  let component: Kleidung;
  let fixture: ComponentFixture<Kleidung>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Kleidung],
    }).compileComponents();

    fixture = TestBed.createComponent(Kleidung);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
