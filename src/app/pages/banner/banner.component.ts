import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-banner',
  imports: [RouterLink],
  templateUrl: './banner.component.html',
  styleUrl: './banner.component.css'
})
export class BannerComponent {
  // Simule l'état de connexion
  isLoggedIn: boolean = true;
  username: string = '';
  constructor(private authService: AuthService) {} 

  ngOnInit(): void {
    this.isLoggedIn = this.authService.isLoggedIn();
    const user = this.authService.getUser();
    if (user && user.username) {
      this.username = user.username;
    }
  }

  get userInitial(): string {
    return this.username ? this.username.charAt(0).toUpperCase() : '?';
  }

  logout() {
    console.log('Déconnexion...');
    this.authService.logout()
    this.isLoggedIn = false;
  }
}
