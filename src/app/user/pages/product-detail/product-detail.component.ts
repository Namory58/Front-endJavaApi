import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink, RouterModule } from '@angular/router';
import { ProduitService } from '../../../services/produit.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule,RouterLink],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {
  produit: any = null;
  produitsSimilaires: any[] = [];
  isLoading = true;

  constructor(
    private route: ActivatedRoute,
    private produitService: ProduitService
  ) { }

  ngOnInit(): void {
    // On surveille les changements d'ID dans l'URL
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.loadProduct(+id);
      }
    });
  }

  loadProduct(id: number): void {
    this.isLoading = true;
    this.produitService.getProductById(id).subscribe({
      next: (response) => {
        this.produit = response.data;
        
        // CORRECTION : On calcule les produits similaires UNIQUEMENT 
        // une fois que le produit principal est chargé
        this.loadSimilarProducts();
        
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement du produit:', err);
        this.isLoading = false;
      }
    });
  }

  private loadSimilarProducts(): void {
  // 1. On s'abonne à l'observable des produits du service
  // On utilise l'observable _produits$ (ou la version publique que tu as dû créer)
  this.produitService.produits$.subscribe(allProducts => {
    if (allProducts && this.produit) {
      this.produitsSimilaires = allProducts
        .filter((p: any) => 
          p.category?.id === this.produit.category?.id && 
          p.id !== this.produit.id
        )
        .slice(0, 4);
    }
  });

  // 2. On déclenche le chargement (si la liste est vide par exemple)
  this.produitService.getProduits(0, 50); // On prend une taille plus large pour avoir plus de chances de trouver des similaires
}

  addToCart(): void {
    console.log('Produit ajouté au panier:', this.produit.name);
  }
}