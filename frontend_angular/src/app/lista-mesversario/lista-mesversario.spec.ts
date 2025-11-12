import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaMesversario } from './lista-mesversario';

describe('ListaMesversario', () => {
  let component: ListaMesversario;
  let fixture: ComponentFixture<ListaMesversario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaMesversario]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListaMesversario);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
