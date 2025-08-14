import { TestBed } from '@angular/core/testing';

import { ParticleEffects } from './particle-effects';

describe('ParticleEffects', () => {
  let service: ParticleEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ParticleEffects);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
