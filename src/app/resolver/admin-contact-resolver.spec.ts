import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { adminContactResolver } from './admin-contact-resolver';

describe('adminContactResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) => 
      TestBed.runInInjectionContext(() => adminContactResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
