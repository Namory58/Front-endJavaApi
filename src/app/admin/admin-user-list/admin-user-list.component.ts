import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';
import { AuthService } from '../../core/services/auth.service';
import { Role, User } from '../../models/user.model';
import { AdminService } from '../../services/admin.service';
import { ConfirmationAdminDeleteComponent } from "../../modals/confirmation-admin-delete/confirmation-admin-delete.component";
import { firstValueFrom } from 'rxjs';
import { UserEditModalComponent } from "../../modals/user-edit-modal/user-edit-modal.component"; // AJOUT : Indispensable pour await firstValueFrom

@Component({
  selector: 'app-admin-user-list',
  standalone: true,
  imports: [CommonModule, ConfirmationAdminDeleteComponent, UserEditModalComponent],
  templateUrl: './admin-user-list.component.html',
  styleUrl: './admin-user-list.component.css'
})
export class AdminUserListComponent implements OnInit {

  showDeleteModal = false;
  isEditModalOpen = false;
  isAddModalOpen = false;

  userToDeleteId: number | null = null;
  users: User[] = [];
  currentAdminId: any = null;
  selectedUser: User | null = null;
  rolesList: User["roles"] = [];
  isLoading = false;
  messageSucces = "";
  constructor(
    private userService: UserService,
    private adminService: AdminService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    const user = this.authService.getUser();
    this.currentAdminId = user?.id;
    this.loadUsers();
    this.adminService.getRole().subscribe({
      next: (response: any) => {
        if (response && response.data) {
          this.rolesList = response.data;
        }
      },
      error: (err) => {
        console.error("Erreur lors de la récupération des rôles :", err);
      }
    });
  }
  loadUsers(): void {
    this.adminService.getUsers().subscribe({
      next: (response: any) => {
        if (response && response.success) {
          this.users = response.data;
        } else if (Array.isArray(response)) {
          this.users = response;
        }
      },
      error: (err) => {
        console.error('Erreur de chargement des utilisateurs', err);
      }
    });
  }
  refraichirListe(): void {
    this.loadUsers();
  }
  async onEdit(user: User) {
    this.selectedUser = user;
    this.isEditModalOpen = true;
  }
  onDelete(userId: number): void {
    this.userToDeleteId = userId;
    this.showDeleteModal = true;
  }
  async handleConfirmDelete(): Promise<void> {
    if (!this.userToDeleteId) return;
    this.isLoading = true;
    try {
      await firstValueFrom(this.adminService.deleteUser(this.userToDeleteId));
      this.messageSucces = "Utilisateur supprimé avec succès.";
      this.refraichirListe();
    } catch (err) {
      this.messageSucces = "Impossible de supprimer cet utilisateur. Vérifiez vos droits admin.";
    } finally {
      this.closeModal();
      this.isLoading = false;
      setTimeout(() => {
        this.messageSucces = "";
      }, 3000);
    }
  }

  closeModal(): void {
    this.showDeleteModal = false;
    this.isEditModalOpen = false;
    this.userToDeleteId = null;
    this.selectedUser = null;
  }
  handleUpdate(): void {
    this.messageSucces = "Utilisateur modifié avec succès.";
    this.loadUsers();
    this.closeModal();
    setTimeout(() => {
      this.messageSucces = "";
    }, 3000);
  }

  countAdmins(): number {
    return this.users.filter(user =>
      user.roles && user.roles.some(role => role.authority === "ADMIN")
    ).length;
  }

  countStandardUsers(): number {
    return this.users.filter(user =>
      user.roles && !user.roles.some(role => role.authority === "ADMIN")
    ).length;
  }
}