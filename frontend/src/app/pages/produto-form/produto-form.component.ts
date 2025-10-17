import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { ProdutoService } from '../../core/services/produto.service';
import { Produto } from '../../core/models/produto.model';

@Component({
  selector: 'app-produto-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './produto-form.component.html'
})
export class ProdutoFormComponent implements OnInit {
  public form!: FormGroup; // inicialização no ngOnInit
  public id?: number;

  constructor(
    private fb: FormBuilder,
    private service: ProdutoService,
    public router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // inicializa o form
    this.form = this.fb.group({
      nome: ['', Validators.required],
      descricao: [''],
      preco: [0, Validators.required],
      quantidade: [0, Validators.required]
    });

    this.id = Number(this.route.snapshot.paramMap.get('id'));
    if(this.id) {
      this.service.getById(this.id).subscribe(prod => {
        this.form.patchValue({
          nome: prod.nome || '',
          descricao: prod.descricao || '',
          preco: prod.preco || 0,
          quantidade: prod.quantidade || 0
        });
      });
    }
    
  }

  save() {
    const produto: Produto = {
      id: this.id,
      nome: this.form.value.nome || '',
      descricao: this.form.value.descricao || '',
      preco: this.form.value.preco || 0,
      quantidade: this.form.value.quantidade || 0
    };

    if(this.id) {
      this.service.update(produto).subscribe(() => this.router.navigate(['/']));
    } else {
      this.service.create(produto).subscribe(() => this.router.navigate(['/']));
    }
  }
}
