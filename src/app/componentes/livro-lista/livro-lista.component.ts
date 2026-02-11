import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { Editora } from '../../modelos/editora'; 
import { Livro } from '../../modelos/livro'; 
import { ControleEditoraService } from '../../servicos/controle-editora.service';
import { ControleLivrosService } from '../../servicos/controle-livros.service'; 

@Component({
  selector: 'app-livro-lista',
  templateUrl: './livro-lista.component.html',
  styleUrl: './livro-lista.component.css',
  standalone: false,
})

export class LivroListaComponent implements OnInit {
  public editoras: Array<Editora> = [];
  public livros: Array<Livro> = [];

  // Injeção dos serviços através do construtor
  constructor(
    private servEditora: ControleEditoraService,
    private servLivros: ControleLivrosService
  ) { }

  // Preenchimento dos vetores ao inicializar o componente
  ngOnInit(): void {
  this.servLivros.obterLivros().then(dados => {
    this.livros = dados;
  });
  }


  excluir = (codigo: string): void => { 
  this.servLivros.excluir(codigo).then((sucesso) => {
    if (sucesso) {
      this.servLivros.obterLivros().then(dados => {
        this.livros = dados;
      });
    }
  });
  }

  // Método obterNome no estilo Arrow Function
  obterNome = (codEditora: number): string | undefined => {
    return this.servEditora.getNomeEditora(codEditora);
  }
}