import { Routes } from '@angular/router';

import { AdminLayoutComponent } from './admin/admin-layout/admin-layout.component';
import { AdminProductListComponent } from './admin/admin-product-list/admin-product-list.component';
import { AdminOrderListComponent } from './admin/admin-order-list/admin-order-list.component';
import { AdminUserListComponent } from './admin/admin-user-list/admin-user-list.component';
import { DashboardComponent } from './admin/pages/dashboard/dashboard.component';
import { UserLayoutComponent } from './user/user-layout/user-layout.component';
import { UserProfileComponent } from './user/pages/user-profile/user-profile.component';
import { UserOrdersComponent } from './user/pages/user-orders/user-orders.component';
import { UserSettingsComponent } from './user/pages/user-settings/user-settings.component';
import { HomeComponent } from './user/pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';

import { ProductDetailComponent } from './user/pages/product-detail/product-detail.component';
import { CartComponent } from './user/pages/cart/cart.component';

export const routes: Routes = [
    // 1. Authentification
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },

    // 2. Espace ADMIN (Garde son préfixe /admin)
    {
        path: 'admin',
        component: AdminLayoutComponent,
        children: [
            { path: 'dashboard/:id', component: DashboardComponent },
            { path: 'products/:id', component: AdminProductListComponent },
            { path: 'orders/:id', component: AdminOrderListComponent },
            { path: 'users/:id', component: AdminUserListComponent },
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
        ]
    },

    // 3. Espace USER / PUBLIC (Sans le préfixe 'user' dans l'URL)
    {
        path: '',
        component: UserLayoutComponent,
        children: [
            { path: 'home', component: HomeComponent },
            { path: 'home/user/:id', component: HomeComponent },
            { path: 'profile/user/:id', component: UserProfileComponent },
            { path: 'produit/detail/:id', component:ProductDetailComponent  },
            { path: 'my-orders', component: UserOrdersComponent },
            { path: 'cart', component: CartComponent },
            { path: 'settings', component: UserSettingsComponent },
            // Redirection interne au groupe : si on tape juste le site, on va vers home
            { path: '', redirectTo: 'home', pathMatch: 'full' }
        ]
    },
    { path: '**', redirectTo: 'home' }
];