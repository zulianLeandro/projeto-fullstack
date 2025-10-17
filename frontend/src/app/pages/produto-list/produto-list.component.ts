import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ProdutoService } from '../../core/services/produto.service';
import { Produto } from '../../core/models/produto.model';

@Component({
  selector: 'app-produto-list',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule, MatIconModule],
  templateUrl: './produto-list.component.html'
})
export class ProdutoListComponent implements OnInit {
  produtos: Produto[] = [];

  constructor(private service: ProdutoService, private router: Router) {}

  ngOnInit(): void {
    this.loadProdutos();
  }

  loadProdutos() {
    this.service.getAll().subscribe(res => this.produtos = res);
  }

  edit(produto: Produto) {
    this.router.navigate(['/produto-form', produto.id]);
  }

  delete(produto: Produto) {
    if(confirm(`Deseja excluir ${produto.nome}?`)) {
      this.service.delete(produto.id!).subscribe(() => this.loadProdutos());
    }
  }

  create() {
    this.router.navigate(['/produto-form']);
  }
}
