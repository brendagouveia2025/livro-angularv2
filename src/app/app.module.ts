import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { RouterModule, Routes } from '@angular/router'; // 1. Importe o RouterModule aqui

// Importe os serviços
import { ControleEditoraService } from './servicos/controle-editora.service';
import { ControleLivrosService } from './servicos/controle-livros.service';
// Importe seus componentes
import { LivroListaComponent } from './componentes/livro-lista/livro-lista.component';
import { LivroDadosComponent } from './componentes/livro-dados/livro-dados.component';

// 2. Defina as rotas (se ainda não tiver um arquivo separado para isso)
const routes: Routes = [
  { path: 'lista', component: LivroListaComponent },
  { path: 'dados', component: LivroDadosComponent }, // Se já tiver o componente de dados
  { path: '', redirectTo: '/lista', pathMatch: 'full' } // 'full' deve ser exatamente assim
];

@NgModule({
  declarations: [
    AppComponent,
    LivroListaComponent,
    LivroDadosComponent
    
  ],
  imports: [
    BrowserModule,
    FormsModule,
    RouterModule.forRoot(routes)
  ],
  providers: [
    ControleEditoraService, 
    ControleLivrosService   
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }