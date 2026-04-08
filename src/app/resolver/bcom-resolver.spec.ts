import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { bcomResolver } from './bcom-resolver';

describe('bcomResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) => 
      TestBed.runInInjectionContext(() => bcomResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
