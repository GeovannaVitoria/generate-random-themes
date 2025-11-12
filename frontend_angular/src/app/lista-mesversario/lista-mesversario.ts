import { Component, OnInit } from '@angular/core';
import { ListaMesversarioService } from '../services/lista-mesversario';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-mesversario',
  imports: [CommonModule],
  templateUrl: './lista-mesversario.html',
  styleUrl: './lista-mesversario.css',
})
export class ListaMesversario implements OnInit{
  lista_mesversario: any[] = [];

  constructor(private listaMesversarioService: ListaMesversarioService) {}

  ngOnInit(): void {
      this.listaMesversarioService.buscarLista().subscribe({
      // next: (dados) => this.listaMesversarioService = dados,
      next: (dados) => this.lista_mesversario = [dados],
      error: (erro) => console.error('Erro ao buscar usuários:', erro)
    });
  }

}
