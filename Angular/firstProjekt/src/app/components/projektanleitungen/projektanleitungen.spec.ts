import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Projektanleitungen } from './projektanleitungen';

describe('Projektanleitungen', () => {
  let component: Projektanleitungen;
  let fixture: ComponentFixture<Projektanleitungen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Projektanleitungen],
    }).compileComponents();

    fixture = TestBed.createComponent(Projektanleitungen);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
