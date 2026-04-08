import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { bcaResolver } from './bca-resolver';

describe('bcaResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) => 
      TestBed.runInInjectionContext(() => bcaResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
