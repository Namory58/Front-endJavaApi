import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminLayoutComponent } from '../admin-layout/admin-layout.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AdminProductListComponent } from '../admin-product-list/admin-product-list.component';
import { AdminOrderListComponent } from '../admin-order-list/admin-order-list.component';
import { AdminUserListComponent } from '../admin-user-list/admin-user-list.component';

const routes: Routes = [
  {
    path: '',
    component: AdminLayoutComponent, 
    children: [
      { path: 'dashboard', component: DashboardComponent }, 
      { path: 'products', component: AdminProductListComponent }, // Contenu des Produits
      { path: 'orders', component: AdminOrderListComponent },      // Contenu des Commandes
      { path: 'users', component: AdminUserListComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }