import { Routes } from '@angular/router';
import { CadastrarComponent } from './pages/cadastrar/cadastrar.component';
import { ConsultarComponent } from './pages/consultar/consultar.component';
import { AlterarComponent } from './pages/alterar/alterar.component';
import { ExcluirComponent } from './pages/excluir/excluir.component';
import { ListagemComponent } from './pages/listagem/listagem.component';

export const routes: Routes = [
  { path: '', redirectTo: 'medicamentos', pathMatch: 'full' },
  { path: 'medicamentos', component: ListagemComponent },
  { path: 'medicamentos/cadastrar', component: CadastrarComponent },
  { path: 'medicamentos/consultar/:id', component: ConsultarComponent },
  { path: 'medicamentos/alterar/:id', component: AlterarComponent },
  { path: 'medicamentos/excluir/:id', component: ExcluirComponent },
  { path: '**', redirectTo: 'medicamentos' }
];

