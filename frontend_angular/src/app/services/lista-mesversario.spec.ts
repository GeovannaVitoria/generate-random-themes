import { TestBed } from '@angular/core/testing';

import { ListaMesversario } from './lista-mesversario';

describe('ListaMesversario', () => {
  let service: ListaMesversario;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ListaMesversario);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
