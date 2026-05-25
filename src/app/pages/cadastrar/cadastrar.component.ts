import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MedicamentosService } from '../../core/services/medicamentos.service';
import { Medicamento } from '../../core/types/types';

@Component({
  selector: 'app-cadastrar',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './cadastrar.component.html',
  styleUrls: ['./cadastrar.component.css']
})
export class CadastrarComponent {
  nome = '';
  dosagem = '';
  salvando = false;
  erro: string | null = null;

  constructor(private medicamentosService: MedicamentosService) {}

  salvar(): void {
    this.salvando = true;
    this.erro = null;

    const payload: Omit<Medicamento, 'id'> = {
      nome: this.nome.trim() || undefined,
      dosagem: this.dosagem.trim() || undefined
    };

    this.medicamentosService.cadastrar(payload).subscribe({
      next: () => {
        this.salvando = false;
        // limpa o formulário para novo cadastro
        this.nome = '';
        this.dosagem = '';
      },
      error: () => {
        this.erro = 'Falha ao cadastrar.';
        this.salvando = false;
      }
    });
  }
}

