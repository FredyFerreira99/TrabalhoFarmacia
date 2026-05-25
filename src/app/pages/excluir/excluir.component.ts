import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MedicamentosService } from '../../core/services/medicamentos.service';

@Component({
  selector: 'app-excluir',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './excluir.component.html',
  styleUrls: ['./excluir.component.css']
})
export class ExcluirComponent implements OnInit {
  id: number | null = null;
  erro: string | null = null;
  excluindo = false;
  sucesso = false;

  constructor(
    private route: ActivatedRoute,
    private medicamentosService: MedicamentosService
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    if (!this.id) return;

    const ok = confirm('Deseja excluir este medicamento?');
    if (!ok) return;

    this.excluir();
  }

  excluir(): void {
    if (!this.id) return;
    this.excluindo = true;
    this.erro = null;

    this.medicamentosService.excluir(this.id).subscribe({
      next: () => {
        this.excluindo = false;
        this.sucesso = true;
      },
      error: () => {
        this.erro = 'Falha ao excluir.';
        this.excluindo = false;
      }
    });
  }
}

