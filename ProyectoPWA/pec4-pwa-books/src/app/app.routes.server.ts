import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [

  {
    path: 'book/:id',
    renderMode: RenderMode.Server
  },

  
  {
    path: '',
    renderMode: RenderMode.Prerender
  },

  
  {
    path: '**',
    renderMode: RenderMode.Server
  }
];
