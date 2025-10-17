import { Routes } from '@angular/router';
import { ProdutoListComponent } from './pages/produto-list/produto-list.component';
import { ProdutoFormComponent } from './pages/produto-form/produto-form.component';

export const routes: Routes = [
  { path: '', component: ProdutoListComponent },
  { path: 'novo', component: ProdutoFormComponent },       
  { path: 'editar/:id', component: ProdutoFormComponent }  
];
