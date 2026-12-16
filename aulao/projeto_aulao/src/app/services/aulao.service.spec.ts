import { TestBed } from '@angular/core/testing';

import { AulaoService } from './aulao.service';

describe('AulaoService', () => {
  let service: AulaoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AulaoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
