# TODO - Correção do CRUD (Medicamentos)

- [ ] Atualizar `src/app/app.routes.ts` com rotas para as telas do CRUD.
- [ ] Atualizar `src/app/header/header.component.html` e `header.component.ts` com navegação (routerLink).
- [ ] Implementar `ListagemComponent` (TS + HTML) chamando `MedicamentosService.listar()`.
- [ ] Implementar `CadastrarComponent` (TS + HTML) chamando `MedicamentosService.cadastrar()` com `[(ngModel)]`.
- [ ] Implementar `ConsultarComponent` (TS + HTML) lendo `id` da rota e chamando `buscarPorId()`.
- [ ] Implementar `AlterarComponent` (TS + HTML) lendo `id` da rota, carregando dados e chamando `alterar()`.
- [ ] Implementar `ExcluirComponent` (TS + HTML) lendo `id` da rota e chamando `excluir()`.
- [ ] Garantir imports necessários em cada componente (`FormsModule`, `CommonModule` se preciso, `RouterLink`, etc.).
- [ ] Ajustar CSS mínimo para deixar as telas visíveis e organizadas.
- [ ] Rodar `npm run build` e/ou `ng serve` para validar.

