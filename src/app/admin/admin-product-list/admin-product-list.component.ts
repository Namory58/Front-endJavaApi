import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, Subject, firstValueFrom } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

// Services
import { ProduitService } from '../../services/produit.service';
import { CategoriesService } from '../../services/categories.service';
import { AdminService } from '../../services/admin.service';

// Modales
import { ConfirmationModalComponent } from '../../modals/confirmation-modal/confirmation-modal.component';
import { ProductEditModalComponent } from '../../modals/product-edit-modal/product-edit-modal.component';
import { ProductAddModalComponent } from '../../modals/product-add-modal/product-add-modal.component';
import { ProductImportModalComponent } from '../../modals/product-import-modal/product-import-modal.component';
import { Produits } from '../../models/produit.model';

@Component({
  selector: 'app-admin-product-list',
  standalone: true,
  imports: [
    CommonModule,
    ConfirmationModalComponent,
    ProductEditModalComponent,
    ProductAddModalComponent,
    ProductImportModalComponent
  ],
  templateUrl: './admin-product-list.component.html',
  styleUrl: './admin-product-list.component.css'
})
export class AdminProductListComponent implements OnInit, OnDestroy {

  produits$: Observable<any[]>;
  categories$: Observable<any[]>;

  pageActuelle = 0;
  taillePage = 12;
  estDernierePage = false;
  totalElements = 0;
  isLoading = false;
  messageSucces: string | null = null;
  isImportModalOpen: boolean = false;

  private destroy$ = new Subject<void>();

  // --- États des Modales ---
  showDeleteModal = false;
  isEditModalOpen = false;
  isAddModalOpen = false; // <--- AJOUTÉ : La variable manquante

  filterCritical: boolean = false;
  productIdToDelete: number | null = null;
  selectedProduct: any = null;

  constructor(
    private produitService: ProduitService,
    private categoriesService: CategoriesService,
    private adminService: AdminService
  ) {
    this.produits$ = this.produitService.produits$;
    this.categories$ = this.categoriesService.categories$;
  }

  ngOnInit(): void {
    this.categoriesService.loadCategories();

    this.produitService.pagination$
      .pipe(takeUntil(this.destroy$))
      .subscribe(pagination => {
        if (pagination) {
          this.estDernierePage = pagination.last ?? false;
          this.pageActuelle = pagination.number ?? pagination.pageNumber ?? 0;
          this.totalElements = pagination.totalElements ?? 0;
          this.isLoading = false;
        }
      });

    this.chargerDonnees();
  }

  chargerDonnees(): void {
    this.isLoading = true;
    this.produitService.getProduits(this.pageActuelle, this.taillePage);
  }

  changerPage(nouvellePage: number): void {
    if (this.isLoading || nouvellePage < 0) return;
    if (nouvellePage > this.pageActuelle && this.estDernierePage) return;
    this.pageActuelle = nouvellePage;
    this.chargerDonnees();
    this.scrollToTop();
  }

  private scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onAdd(): void {
    this.isAddModalOpen = true;
  }

  async onEdit(id: number): Promise<void> {
    this.isLoading = true;
    try {
      const produit = await this.produitService.getProduitByIdForEdit(id);
      if (produit) {
        this.selectedProduct = produit;
        this.isEditModalOpen = true;
      }
    } catch (err) {
      console.error('Erreur chargement:', err);
    } finally {
      this.isLoading = false;
    }
  }

  handleImportSuccess(nbProduits: number) {
    this.isImportModalOpen = false;
    this.messageSucces = `${nbProduits} produits ont été importés avec succès !`;

    this.categoriesService.loadCategories();
    this.changerPage(0);

    setTimeout(() => {
      this.messageSucces = '';
    }, 5000);
  }

  async handleCreate(productData: Produits): Promise<void> {
    this.isLoading = true;
    try {
      await firstValueFrom(this.adminService.createProduit(productData));
      this.messageSucces = "Produit créé avec succès !";
      this.isAddModalOpen = false; // Ferme la modale d'ajout
      this.refraichirListe();
    } catch (err) {
      console.error('Erreur création:', err);
      alert("La création a échoué.");
    } finally {
      this.isLoading = false;
    }
  }


  async handleUpdate(productData: any): Promise<void> {
    this.isLoading = true;
    try {
      await firstValueFrom(this.adminService.updateProduit(productData.id, productData));
      this.messageSucces = "Produit mis à jour !";
      this.isEditModalOpen = false;
      this.refraichirListe();
    } catch (err) {
      console.error('Erreur mutation:', err);
      alert("La mise à jour a échoué.");
    } finally {
      this.isLoading = false;
    }
  }

  onDeleteRequest(id: number): void {
    this.productIdToDelete = id;
    this.showDeleteModal = true;
  }

  async handleConfirmDelete(): Promise<void> {
    if (!this.productIdToDelete) return;
    this.isLoading = true;
    try {
      await firstValueFrom(this.adminService.deleteProduit(this.productIdToDelete));
      this.messageSucces = "Produit supprimé avec succès.";
      if (this.totalElements % this.taillePage === 1 && this.pageActuelle > 0) {
        this.pageActuelle--;
      }
      this.refraichirListe();
    } catch (err) {
      console.error('Erreur suppression:', err);
      alert("Impossible de supprimer ce produit.");
    } finally {
      this.closeModal();
      this.isLoading = false;
    }
  }

  private refraichirListe(): void {
    this.isLoading = true;
    this.produitService.clearProduits();
    this.chargerDonnees();
    setTimeout(() => this.messageSucces = null, 3000);
  }

  closeModal(): void {
    this.showDeleteModal = false;
    this.isEditModalOpen = false;
    this.isAddModalOpen = false; // <--- AJOUTÉ
    this.productIdToDelete = null;
    this.selectedProduct = null;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }


  toggleCriticalFilter() {
    this.filterCritical = !this.filterCritical;
  }

  filterCriticalProducts(products: any[]) {
    return products.filter(p => p.stockQuantity < 4);
  }
}