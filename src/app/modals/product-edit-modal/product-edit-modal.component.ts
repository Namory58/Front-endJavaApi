import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Categories } from '../../models/categories';
import { AdminService } from '../../services/admin.service';



@Component({
  selector: 'app-product-edit-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-edit-modal.component.html',
  styleUrls: ['./product-edit-modal.component.css']
})
export class ProductEditModalComponent implements OnChanges {
  @Input() isOpen = false;
  @Input() product: any = null; 
  @Output() updated = new EventEmitter<any>();
  @Output() closed = new EventEmitter<void>();
  @Input() categories: Categories[] = [];

  productForm: FormGroup;

  constructor(private fb: FormBuilder, private adminService: AdminService) {
    this.productForm = this.fb.group({
      id: [null],
      name: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]],
      stockQuantity: [0, [Validators.required, Validators.min(0)]],
      category: ['', Validators.required],
      description: ['', Validators.required],
      lienImage: ['', Validators.required]
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['product'] && this.product) {
      this.productForm.patchValue({
        id: this.product.id,
        name: this.product.name,
        price: this.product.price,
        stockQuantity: this.product.stockQuantity,
        category: this.product.category?.id || this.product.category,
        description : this.product.description,
        lienImage : this.product.lienImage
      });
    }

    // 3. Si on ferme la modale, on reset le formulaire
    if (changes['isOpen'] && !this.isOpen) {
      this.productForm.reset();
    }
  }

  close() {
    this.closed.emit();
  }

submit() {
  if (this.productForm.valid && this.product) {
    const formValues = this.productForm.value;

    const payload = {
      ...this.product,
      id: Number(formValues.id),
      name: formValues.name,
      lienImage: formValues.lienImage,
      price: Number(formValues.price),
      stockQuantity: Number(formValues.stockQuantity),
      category: { id: Number(formValues.category) },
      description : formValues.description
    };

    this.adminService.updateProduit(payload.id, payload).subscribe({
      next: (response: any) => {
        if (response && response.success) {
          console.log('Produit mis à jour (data) :', response.data);
          this.updated.emit(response.data); 
          this.close();
        }
      },
      error: (err) => {
        console.error('Erreur API :', err);
        alert("Erreur de mise à jour. Vérifiez vos permissions ADMIN.");
      }
    });
  }
}}