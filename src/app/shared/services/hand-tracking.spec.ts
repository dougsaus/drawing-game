import { TestBed } from '@angular/core/testing';

import { HandTracking } from './hand-tracking';

describe('HandTracking', () => {
  let service: HandTracking;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HandTracking);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
