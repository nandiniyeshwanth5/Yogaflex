import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Yogaclass } from './yogaclass.component';

describe('Yogaclass', () => {
  let component: Yogaclass;
  let fixture: ComponentFixture<Yogaclass>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Yogaclass]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Yogaclass);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
