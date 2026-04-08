import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { mcaResolver } from './mca-resolver';

describe('mcaResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) => 
      TestBed.runInInjectionContext(() => mcaResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
