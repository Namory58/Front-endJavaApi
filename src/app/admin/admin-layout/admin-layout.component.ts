import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
// Importe tes vrais services ici
// import { AuthService } from '../../services/auth.service'; 

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-layout.component.html',
  styleUrls: ['./admin-layout.component.css']
})
export class AdminLayoutComponent implements OnInit {
  
  currentUser: any = null;
  userId: string | null = null;

  // 1. Injecte les services dans le constructeur
  constructor(
    private authService: AuthService, // Remplace par ton vrai service
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // 3. Récupération de l'objet utilisateur complet
    this.currentUser = this.authService.getUser(); 
  }

  onLogout() {
    this.authService.logout(); // Appelle la méthode de ton service
  }
}