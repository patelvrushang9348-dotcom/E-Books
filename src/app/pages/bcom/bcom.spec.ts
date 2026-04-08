import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Bcom } from './bcom';

describe('Bcom', () => {
  let component: Bcom;
  let fixture: ComponentFixture<Bcom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Bcom]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Bcom);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
