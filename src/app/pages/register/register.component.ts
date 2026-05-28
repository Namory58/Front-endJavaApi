import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  // 1. Déclarer la regex comme une propriété de classe (readonly est une bonne pratique ici)
  readonly emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/i;

  errorMessage: string = '';
  successMessage: string = '';
  registerForm: FormGroup; // Initialisé directement ou dans le constructeur
  showPassword: boolean = false;

  constructor(
    private fb: FormBuilder, 
    private router: Router, 
    private authService: AuthService
  ) {
    // 2. Initialisation du formulaire
    this.registerForm = this.fb.group({
      email: ['', [
        Validators.required, 
        Validators.pattern(this.emailRegex) // Utilisation de this.emailRegex
      ]],
      username: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(12)]]
    });
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  onSubmitRegister() {
    if (this.registerForm.valid) {
      this.errorMessage = '';
      this.successMessage = '';

      this.authService.register(this.registerForm.value).subscribe({
        next: (response) => {
          this.successMessage = "Inscription réussie ! Redirection...";
          setTimeout(() => this.router.navigate(['/login']), 2000);
        },
        error: (err) => {
          this.errorMessage = err.error?.message || "Une erreur est survenue.";
        }
      });
    } else {
      // Optionnel : Marquer tous les champs comme "touchés" pour afficher les erreurs si le bouton est cliqué
      this.registerForm.markAllAsTouched();
    }
  }
}