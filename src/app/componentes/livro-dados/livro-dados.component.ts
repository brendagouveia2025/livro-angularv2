import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { Router } from '@angular/router';
import { Livro } from '../../modelos/livro';
import { Editora } from '../../modelos/editora';
import { ControleEditoraService } from '../../servicos/controle-editora.service';
import { ControleLivrosService } from '../../servicos/controle-livros.service';

@Component({
  selector: 'app-livro-dados',
  standalone: false,
  templateUrl: './livro-dados.component.html',
  styleUrl: './livro-dados.component.css'
})
export class LivroDadosComponent implements OnInit {
  
  public livro: Livro = new Livro("", 0, '', '', []); 

  // Atributo autoresForm inicializado vazio
  public autoresForm: string = ""; 

  // Atributo editoras inicializado com vetor vazio
  public editoras: Array<Editora> = []; 

 
  constructor(
    private servEditora: ControleEditoraService,
    private servLivros: ControleLivrosService,
    private router: Router
  ) {
    
    this.livro = new Livro("", 0, "", "", []);
  }

  
  ngOnInit(): void {
    this.editoras = this.servEditora.getEditoras();
  }

  
  incluir = (): void => {
    // Preenche o atributo autores separando o texto por quebras de linha 
    this.livro.autores = this.autoresForm.split('\n');
    
    // Invoca o método incluir do serviço de livros 
    this.servLivros.incluir(this.livro);
    
    // Navega para a rota de listagem após a inclusão 
    this.router.navigateByUrl('/lista');
  };
}