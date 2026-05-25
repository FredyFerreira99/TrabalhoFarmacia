import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { ClientesService } from '../../core/services/clientes.service';
import { Cliente } from '../../core/types/types';

@Component({
  selector: 'app-listagem-clientes',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './listagem-clientes.component.html',
  styleUrls: ['./listagem-clientes.component.css']
})
export class ListagemClientesComponent implements OnInit {
  listaClientes: Cliente[] = [];
  carregando = false;
  erro: string | null = null;

  constructor(private clientesService: ClientesService) {}

  ngOnInit(): void {
    this.carregarClientes();
  }

  carregarClientes(): void {
    this.carregando = true;
    this.erro = null;

    this.clientesService.listar().subscribe({
      next: (dados) => {
        this.listaClientes = dados;
        this.carregando = false;
      },
      error: () => {
        this.erro = 'Falha ao carregar clientes.';
        this.carregando = false;
      }
    });
  }

  excluir(id: number): void {
    const ok = confirm('Deseja excluir este cliente?');
    if (!ok) return;

    this.clientesService.excluir(id).subscribe({
      next: () => {
        this.listaClientes = this.listaClientes.filter((c) => c.id !== id);
      },
      error: () => {
        alert('Falha ao excluir.');
      }
    });
  }
}

