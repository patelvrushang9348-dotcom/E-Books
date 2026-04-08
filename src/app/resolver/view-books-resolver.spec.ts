import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { viewBooksResolver } from './view-books-resolver';

describe('viewBooksResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) => 
      TestBed.runInInjectionContext(() => viewBooksResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
