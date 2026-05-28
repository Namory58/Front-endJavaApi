import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../services/admin.service'; // Ajuste le chemin selon ton projet

@Component({
  selector: 'app-admin-order-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-order-list.component.html',
  styleUrl: './admin-order-list.component.css'
})
export class AdminOrderListComponent implements OnInit {
  commandes: any[] = [];
  loading: boolean = true;
  errorMessage: string = '';

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.loading = true;
    this.adminService.getAllOrders().subscribe({
      next: (response) => {
        this.commandes = response.data;
        console.log(this.commandes);
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = "Impossible de charger les commandes.";
        this.loading = false;
        console.error(err);
      }
    });
  }

}