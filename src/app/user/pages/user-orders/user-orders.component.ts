import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CommandeService } from '../../../services/commande.service';
import { ApiResponse } from '../../../models/ApiReponse';

@Component({
  selector: 'app-user-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-orders.component.html',
  styleUrl: './user-orders.component.css'
})
export class UserOrdersComponent implements OnInit {
  orders: any[] = [];
  loading: boolean = true;
  errorMessage: string = '';

  constructor(private commandeService: CommandeService) {}

  ngOnInit(): void {
    // Récupération de l'ID (depuis ton service d'auth ou localStorage)
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
        const userId = JSON.parse(storedUser).id;
        this.loadOrders(userId);
        console.log(this.loadOrders);
    } else {
        this.loading = false;
        this.errorMessage = "Utilisateur non identifié.";
    }
  }

  loadOrders(userId: number): void {
    this.commandeService.getUserOrders(userId).subscribe({
      next: (response: ApiResponse<any[]>) => {
        if (response.success) {
          this.orders = response.data;
          console.log(response.data);
        }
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