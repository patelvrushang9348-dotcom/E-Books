import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Mca } from './mca';

describe('Mca', () => {
  let component: Mca;
  let fixture: ComponentFixture<Mca>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mca]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Mca);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
