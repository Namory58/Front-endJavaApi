import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Import nécessaire pour le pipe json, if, for
import { Router, RouterModule } from '@angular/router';
import { User } from '../../../models/user.model';

@Component({
  selector: 'app-user-profile',
  standalone: true, // Important si tu es en Angular 17+
  imports: [CommonModule, RouterModule],
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.css'
})
export class UserProfileComponent implements OnInit {
  currentUser: User | undefined; 
  titlePage: string = 'Mon Profil';

  constructor(private router: Router) { }

  ngOnInit(): void {
    const userAuth = localStorage.getItem('user');
    if (userAuth) {
      this.currentUser = JSON.parse(userAuth);
    } else {
      console.log("Aucun utilisateur trouvé dans le localStorage");
    }
  }
}