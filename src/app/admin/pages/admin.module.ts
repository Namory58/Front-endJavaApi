import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminRoutingModule } from './admin-routing.module'; // Import du routing
import { AdminLayoutComponent } from '../admin-layout/admin-layout.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AdminProductListComponent } from '../admin-product-list/admin-product-list.component';
import { AdminOrderListComponent } from '../admin-order-list/admin-order-list.component';
import { AdminUserListComponent } from '../admin-user-list/admin-user-list.component';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    AdminRoutingModule,
    AdminLayoutComponent,
    DashboardComponent,
    AdminProductListComponent,
    AdminOrderListComponent,
    AdminUserListComponent
  ]
})
export class AdminModule { }