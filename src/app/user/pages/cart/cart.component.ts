import { Component, OnInit } from '@angular/core';
import { CartService } from '../../../services/cart.service';
import { CommandeService } from '../../../services/commande.service';
import { Produits } from '../../../models/produit.model';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  [x: string]: any;
  items: Produits[] = [];

  constructor(private cartService: CartService, private commandeService: CommandeService, private router: Router) { }

  ngOnInit() {
    this.items = this.cartService.getItems();
    console.log(this.items);
    this.items.forEach(item => {
      if (!item.stockQuantity) item.stockQuantity = 1;
    });
  }

  isStockExceeded(): boolean {
    return this.items.some(item => item.stockQuantity > item.stockQuantity);
  }
  increaseQty(index: number) {
    this.items[index].stockQuantity++;
  }

  decreaseQty(index: number) {
    if (this.items[index].stockQuantity > 1) {
      this.items[index].stockQuantity--;
    } else {
      this.removeItem(index);
    }
    this.cartService.updateCart(this.items)
  }

  getTotal(): number {
    return this.items.reduce((acc, item) => acc + (item.price * item.stockQuantity), 0);
  }

  clearCart() {
    this.items = this.cartService.clearCart();
  }

  removeItem(index: number) {
    this.items.splice(index, 1);
  }
AddCommande() {
  const userData = localStorage.getItem('user');

  if (!userData) {
    this.router.navigate(['/login']);
    return;
  }

  const user = JSON.parse(userData);
  const userId = user.id;

  // 1. On prépare les items en s'assurant de passer TOUS les champs 
  // requis par ton entité OrderItem (productName, price, etc.)
  const orderItems = this.items
    .filter(item => item.id !== undefined)
    .map(item => ({
      produit: { id: item.id as number },
      quantity: item.stockQuantity,
      productName: item.name,    // <--- Ajouté selon ton entité
      price: item.price,         // <--- Ajouté selon ton entité
      productImage: item.lienImage   // <--- Ajouté selon ton entité
    }));

  if (orderItems.length === 0) {
    alert("Panier vide ou invalide");
    return;
  }

  // 2. Appel au service
  this.commandeService.createOrder(userId, orderItems).subscribe({
    next: (response) => {
      console.log('Commande réussie', response);
      this.cartService.clearCart();
      this.items = [];
      alert('Commande envoyée avec succès !');
    },
    error: (err) => {
      console.error('Erreur commande', err);
      // Log plus précis pour débugger l'erreur 500
      if (err.status === 500) {
        alert('Erreur serveur (500) : Vérifiez que tous les champs produits sont remplis.');
      } else {
        alert('Erreur lors de la commande');
      }
    }
  });
}
}