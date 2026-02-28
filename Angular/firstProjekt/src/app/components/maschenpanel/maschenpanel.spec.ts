import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Maschenpanel } from './maschenpanel';

describe('Maschenpanel', () => {
  let component: Maschenpanel;
  let fixture: ComponentFixture<Maschenpanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Maschenpanel],
    }).compileComponents();

    fixture = TestBed.createComponent(Maschenpanel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
