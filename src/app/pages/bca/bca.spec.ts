import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Bca } from './bca';

describe('Bca', () => {
  let component: Bca;
  let fixture: ComponentFixture<Bca>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Bca]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Bca);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
