import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-confirmation-admin-delete',
  imports: [CommonModule],
  templateUrl: './confirmation-admin-delete.component.html',
  styleUrl: './confirmation-admin-delete.component.css'
})
export class ConfirmationAdminDeleteComponent {
  @Input() isOpen = false;
  @Input() title = 'Confirmation';
  @Input() message = 'Êtes-vous sûr de vouloir effectuer cette action ?';
  @Input() confirmText = 'Confirmer';
  @Input() cancelText = 'Annuler';
  @Input() isDanger = true; 

  @Output() confirmed = new EventEmitter<void>();
  @Output() closed = new EventEmitter<void>();

  onConfirm() {
    this.confirmed.emit();
    this.onClose();
  }

  onClose() {
    this.closed.emit();
  }
}

