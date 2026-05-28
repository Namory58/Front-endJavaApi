import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../../services/admin.service'; // <--- Import de AdminService

@Component({
  selector: 'app-product-import-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-import-modal.component.html',
  styleUrl: './product-import-modal.component.css'
})
export class ProductImportModalComponent {
  @Input() isOpen = false;
  @Output() closed = new EventEmitter<void>();
  @Output() imported = new EventEmitter<number>();

  // On injecte AdminService car c'est lui qui contient la méthode importProduits
  private adminService = inject(AdminService);

  jsonContent: string = '';
  isLoading = false;

  close() {
    this.jsonContent = '';
    this.closed.emit();
  }

  submitImport() {
    if (!this.jsonContent.trim()) {
      alert('Veuillez coller du contenu JSON.');
      return;
    }
    try {
      const data = JSON.parse(this.jsonContent);

      if (!Array.isArray(data)) {
        alert('Le JSON doit être un tableau de produits [ {...}, {...} ]');
        return;
      }
      this.isLoading = true;


      this.adminService.importProduits(data).subscribe({
        next: (response) => {
          this.isLoading = false;
          // je veux envoyer le nombre de produits importer ici à ma page admin-produit-liste
          const Nb = data.length;

          // 3. Émettez cette valeur
          this.imported.emit(Nb);
          this.close();
        },
        error: (err) => {
          console.error('Erreur lors de l\'import', err);
          alert('Erreur lors de l\'importation : ' + err.message);
          this.isLoading = false;
        }
      });

    } catch (e) {
      alert('Le format JSON est invalide. Vérifiez les crochets et les virgules.');
      this.isLoading = false;
    }
  }
}