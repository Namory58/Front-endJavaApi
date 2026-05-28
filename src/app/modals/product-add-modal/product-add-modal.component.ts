import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Categories } from '../../models/categories';
import { from } from 'rxjs';

@Component({
  selector: 'app-product-add-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-add-modal.component.html',
  styleUrls: ['./product-add-modal.component.css'] // Réutilise le même CSS que l'edit
})
export class ProductAddModalComponent implements OnChanges {
  @Input() isOpen = false;
  @Input() categories: Categories[] = [];

  @Output() created = new EventEmitter<any>();
  @Output() closed = new EventEmitter<void>();

  productForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      lienImage: [''], // Ajoute cette ligne
      price: [0, [Validators.required, Validators.min(0.01)]],
      stockQuantity: [0, [Validators.required, Validators.min(0)]],
      category: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    // On reset le formulaire à chaque fois qu'on ouvre la modale
    if (changes['isOpen'] && this.isOpen) {
      this.productForm.reset({
        price: 0,
        stockQuantity: 0,
        category: ''
      });
    }
  }

  close() {
    this.closed.emit();
  }

  submit() {
    if (this.productForm.valid) {
      const formValues = this.productForm.value;

      const payload = {
        name: formValues.name,
        price: Number(formValues.price),
        lienImage: formValues.lienImage,
        stockQuantity: Number(formValues.stockQuantity),
        category: { id: Number(formValues.category) },
        description : formValues.description
      };

      this.created.emit(payload);
    }
  }
}