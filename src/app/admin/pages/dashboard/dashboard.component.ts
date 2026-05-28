import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../../services/admin.service';
import { ProduitService } from '../../../services/produit.service'; // Ajuste le chemin
import { User } from '../../../models/user.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit, OnDestroy {
  users: User[] = [];
  lowStockCount: number = 0;
  private sub: Subscription = new Subscription();

  constructor(
    private adminService: AdminService,
    private produitService: ProduitService 
  ) { }

  ngOnInit(): void {
    this.loadUsers();
    const productSub = this.produitService.produits$.subscribe(produits => {
      this.lowStockCount = produits ? produits.filter(p => p.stockQuantity < 5).length : 0;
    });
    this.sub.add(productSub);
    this.produitService.getProduits();
  }

  loadUsers(): void {
    this.adminService.getUsers().subscribe({
      next: (res: any) => this.users = res.success ? res.data : (Array.isArray(res) ? res : []),
      error: (err) => console.error(err)
    });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe(); // Nettoyage de l'abonnement
  }
}