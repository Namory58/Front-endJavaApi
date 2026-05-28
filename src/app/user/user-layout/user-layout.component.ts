import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-user-layout',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive,RouterOutlet],
  templateUrl: './user-layout.component.html',
  styleUrls: ['./user-layout.component.css']
})
export class UserLayoutComponent implements OnInit {
  isLoggedIn: boolean = false;
  userInitial: string = '?';
  cartCount: number = 0;
  userId: number | null = null; // On ajoute cette variable

  constructor(private authService: AuthService,private cartService: CartService) { }

  ngOnInit(): void {
    this.authService.authStatus$.subscribe(status => {
      this.isLoggedIn = status;

      if (status) {
        const user = this.authService.getUser();
        if (user) {
          this.userId = Number(user.id);
          this.userInitial = user.username ? user.username.charAt(0).toUpperCase() : 'U';
        }
      } else {
        this.userId = null;
        this.userInitial = '?';
      }
      this.cartService.cartCount$.subscribe(count => {
      this.cartCount = count;
    });
    });
  }

  logout() {
    this.authService.logout();
    this.userId = null; // Reset manuel pour être sûr
  }
}