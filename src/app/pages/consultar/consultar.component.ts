import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MedicamentosService } from '../../core/services/medicamentos.service';
import { Medicamento } from '../../core/types/types';

@Component({
  selector: 'app-consultar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './consultar.component.html',
  styleUrls: ['./consultar.component.css']
})
export class ConsultarComponent implements OnInit {
  id: number | null = null;
  medicamento: Medicamento | null = null;
  carregando = false;
  erro: string | null = null;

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
        this.medicamento = m;
        this.carregando = false;
      },
      error: () => {
        this.erro = 'Medicamento não encontrado.';
        this.carregando = false;
      }
    });
  }
}


