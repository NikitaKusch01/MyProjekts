import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Amigurumi } from './amigurumi';

describe('Amigurumi', () => {
  let component: Amigurumi;
  let fixture: ComponentFixture<Amigurumi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Amigurumi],
    }).compileComponents();

    fixture = TestBed.createComponent(Amigurumi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});