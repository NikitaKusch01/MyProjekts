import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Kleidungpanel } from './kleidungpanel';

describe('Kleidungpanel', () => {
  let component: Kleidungpanel;
  let fixture: ComponentFixture<Kleidungpanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Kleidungpanel],
    }).compileComponents();

    fixture = TestBed.createComponent(Kleidungpanel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
