import { Routes } from '@angular/router';
import { LivroListaComponent } from './componentes/livro-lista/livro-lista.component';
import { LivroDadosComponent } from './componentes/livro-dados/livro-dados.component';

export const routes: Routes = [
  { path: 'lista', component: LivroListaComponent },
  { path: 'dados', component: LivroDadosComponent },
  { path: '', redirectTo: '/lista', pathMatch: 'full' }
];