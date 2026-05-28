import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    CommonModule // Ajouté ici
  ],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  // Utilisation de inject() pour plus de clarté
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private authService = inject(AuthService);

  loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]], // Ajout du validateur email
    password: ['', [Validators.required, Validators.minLength(12)]]
  });

  errorMessage: string = '';
  showPassword: boolean = false;
  isLoading: boolean = false;

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

onSubmit() {
  if (this.loginForm.valid) {
    this.isLoading = true;
    this.errorMessage = '';

    this.authService.login(this.loginForm.value).subscribe({
      next: (response) => {
        setTimeout(() => {
          this.isLoading = false;

          // On vérifie si 'user' existe directement dans la réponse
          // (Si ton serveur renvoie {token: "...", user: {...}})
          const user = response?.user || response?.data?.user;

          if (user) {
            const roleUserLogin = user.roles[0]?.authority;
            const userId = user.id;

            if (roleUserLogin === "USER") {
              // Redirection vers ton URL personnalisée
              this.router.navigate(['home/user', userId]);
            } else if (roleUserLogin === "ADMIN") {
              // Redirection Admin (à adapter selon ta route admin)
              this.router.navigate(['/admin/dashboard',userId]);
            }
          } else {
            this.errorMessage = "Structure de réponse inconnue.";
          }
        }, 1500);
      },
      error: (err) => {
        setTimeout(() => {
          this.isLoading = false;
          // Gestion d'erreur plus robuste
          this.errorMessage = err.error?.message || "Erreur de connexion au serveur.";
        }, 1000);
      }
    });
  }
}
}