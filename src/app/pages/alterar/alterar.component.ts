import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MedicamentosService } from '../../core/services/medicamentos.service';
import { Medicamento } from '../../core/types/types';

@Component({
  selector: 'app-alterar',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './alterar.component.html',
  styleUrls: ['./alterar.component.css']
})
export class AlterarComponent implements OnInit {
  id: number | null = null;
  nome = '';
  dosagem = '';

  carregando = false;
  erro: string | null = null;
  salvando = false;

  constructor(
    private route: ActivatedRoute,
    private medicamentosService: MedicamentosService
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    if (!this.id) return;

    this.carregar();
  }

  carregar(): void {
    this.carregando = true;
    this.erro = null;

    this.medicamentosService.buscarPorId(this.id as number).subscribe({
      next: (m) => {
        this.nome = m.nome ?? '';
        this.dosagem = m.dosagem ?? '';
        this.carregando = false;
      },
      error: () => {
        this.erro = 'Medicamento não encontrado.';
        this.carregando = false;
      }
    });
  }

  salvar(): void {
    if (!this.id) return;

    this.salvando = true;
    this.erro = null;

    const payload: Omit<Medicamento, 'id'> = {
      nome: this.nome.trim() || undefined,
      dosagem: this.dosagem.trim() || undefined
    };

    this.medicamentosService.alterar(this.id, payload).subscribe({
      next: () => {
        this.salvando = false;
      },
      error: () => {
        this.erro = 'Falha ao alterar.';
        this.salvando = false;
      }
    });
  }
}

