import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Maschen } from './maschen';

describe('Maschen', () => {
  let component: Maschen;
  let fixture: ComponentFixture<Maschen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Maschen],
    }).compileComponents();

    fixture = TestBed.createComponent(Maschen);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
