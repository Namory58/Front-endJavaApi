import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';

import { Produits } from '../../models/produit.model';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-produits-item',
  templateUrl: './produits-item.component.html',
  styleUrls: ['./produits-item.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class ProduitsItemComponent implements OnInit {

  @Input() produit!: Produits;

  @Output() addToCart = new EventEmitter<any>();

  constructor(private cartService: CartService) { }

  ngOnInit(): void {
    if (!this.produit) {
      console.warn("Produit manquant pour le composant item");
    }
  }

  onAddToCart(produit: any): void {
    event?.stopPropagation();
    this.cartService.addToCart(produit);
  }
}