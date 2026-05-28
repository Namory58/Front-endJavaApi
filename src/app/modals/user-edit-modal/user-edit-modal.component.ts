import { Component, Input, Output, EventEmitter, SimpleChanges, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AdminService } from '../../services/admin.service';
import { User } from '../../models/user.model';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-user-edit-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-edit-modal.component.html',
  styleUrl: './user-edit-modal.component.css'
})
export class UserEditModalComponent implements OnChanges {
  @Input() isOpen = false;
  @Input() user: User | null = null; // Changé de 'product' à 'user'
  @Output() updated = new EventEmitter<User>();
  @Output() closed = new EventEmitter<void>();
  @Input() roles: User["roles"] = [];

  userForm: FormGroup;
  isLoading = false;

  constructor(private fb: FormBuilder, private adminService: AdminService) {
    this.userForm = this.fb.group({
      id: [null],
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      role: ['', Validators.required],
      enabled: [true],
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if ((changes['user'] || changes['roles']) && this.user) {
      const currentRole = this.user.roles[0].name
      this.userForm.patchValue({
        id: this.user.id,
        username: this.user.username,
        email: this.user.email,
        enabled: this.user.enabled,
        role: currentRole
      });
    }
    if (changes['isOpen'] && !this.isOpen) {
      this.userForm.reset({ enabled: true, role: '' });
    }
  }

  close() {
    this.closed.emit();
  }

  async submit() {
    if (this.userForm.valid && this.user) {
      this.isLoading = true;
      const selectedAuthority = this.userForm.value.role;
      const roleObject = this.roles.find(r => r.authority === selectedAuthority);
      const updatedUser: User = {
        ...this.user,
        username: this.userForm.value.username,
        email: this.userForm.value.email,
        enabled: this.userForm.value.enabled,
        roles: roleObject ? [roleObject] : this.user.roles
      };

      try {
        const response = await firstValueFrom(
          this.adminService.updateUser(this.user.id, updatedUser)
        );
        if (response) {
          this.updated.emit(response);
          this.close();
        }
      } catch (err) {
        console.error("Erreur lors de la mise à jour", err);
      } finally {
        this.isLoading = false;
      }
    }
  }
}