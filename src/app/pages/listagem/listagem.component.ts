import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MedicamentosService } from '../../core/services/medicamentos.service';
import { Medicamento } from '../../core/types/types';

@Component({
  selector: 'app-listagem',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './listagem.component.html',
  styleUrls: ['./listagem.component.css']
})
export class ListagemComponent implements OnInit {
  listaMedicamentos: Medicamento[] = [];
  carregando = false;
  erro: string | null = null;

  constructor(private medicamentosService: MedicamentosService) {}

  ngOnInit(): void {
    this.carregarMedicamentos();
  }

  carregarMedicamentos(): void {
    this.carregando = true;
    this.erro = null;

    this.medicamentosService.listar().subscribe({
      next: (dados) => {
        this.listaMedicamentos = dados;
        this.carregando = false;
      },
      error: () => {
        this.erro = 'Falha ao carregar medicamentos.';
        this.carregando = false;
      }
    });
  }

  excluir(id: number): void {
    const ok = confirm('Deseja excluir este medicamento?');
    if (!ok) return;

    this.medicamentosService.excluir(id).subscribe({
      next: () => {
        this.listaMedicamentos = this.listaMedicamentos.filter((m) => m.id !== id);
      },
      error: () => {
        alert('Falha ao excluir.');
      }
    });
  }
}

