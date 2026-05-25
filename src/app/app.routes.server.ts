import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '**',
    // Evita erro de prerender com rotas parametrizadas (ex: /medicamentos/consultar/:id)
    renderMode: RenderMode.Server
  }
];

