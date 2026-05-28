import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { FormsModule } from '@angular/forms';
import { ProduitsItemComponent } from '../../../pages/produits-item/produits-item.component';
import { ProduitService } from '../../../services/produit.service';
import { CategoriesService } from '../../../services/categories.service';
import { Observable, Subject, takeUntil, debounceTime, distinctUntilChanged } from 'rxjs';
import { Categories } from '../../../models/produit.model';
import { RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ProduitsItemComponent, FormsModule,RouterLink],
  providers: [AuthService],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  private searchSubject = new Subject<SearchQuery>();

  public filtresActuels = { nom: '', categorie: '' };
  public pageActuelle = 0;
  public estDernierePage = false;
  private readonly TAILLE_PAGE = 12;

  produits$: Observable<any[]>;
  categories$: Observable<Categories[]>;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService,
    private produitService: ProduitService,
    private categoriesService: CategoriesService
  ) {
    this.produits$ = this.produitService.produits$;
    this.categories$ = this.categoriesService.categories$;
  }

  ngOnInit(): void {
    
    this.checkAuth();
    this.categoriesService.loadCategories();
    this.initPaginationListener();
    this.initSearchDebounce();
    this.produitService.startPolling(10000, () => ({
      nom: this.filtresActuels.nom,
      categorie: this.filtresActuels.categorie,
      page: this.pageActuelle
    }))
    .pipe(takeUntil(this.destroy$))
    .subscribe();
    this.route.queryParams
      .pipe(takeUntil(this.destroy$))
      .subscribe(params => {
        this.filtresActuels.nom = params['name'] || '';
        this.filtresActuels.categorie = params['category'] || '';
        this.pageActuelle = Number(params['page']) || 0;
        this.chargerDonnees();
      });
      
  }
  private naviguer(nom: string, cat: string, page: number): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        name: nom.trim() || null,
        category: cat || null,
        page: page > 0 ? page : null 
      },
      queryParamsHandling: 'merge'
    });
  }

  private initSearchDebounce(): void {
    this.searchSubject.pipe(
      debounceTime(400),
      distinctUntilChanged((p, c) => p.nom === c.nom && p.categorie === c.categorie),
      takeUntil(this.destroy$)
    ).subscribe(f => this.naviguer(f.nom, f.categorie, 0));
  }

  chargerDonnees(): void {
    const { nom, categorie } = this.filtresActuels;
    if (nom || categorie) {
      this.produitService.searchProduits(nom, categorie, this.pageActuelle, this.TAILLE_PAGE);
    } else {
      this.produitService.getProduits(this.pageActuelle, this.TAILLE_PAGE);
    }
  }

  triggerCombinedSearch(nom: string, categorie: string): void {
    // On pousse dans le subject pour le délai (debounce)
    this.searchSubject.next({ nom, categorie });
  }

  resetSearch(inputNom: HTMLInputElement, selectCat: HTMLSelectElement): void {
    inputNom.value = '';
    selectCat.value = '';
    this.naviguer('', '', 0);
  }

  pageSuivante(): void {
    if (!this.estDernierePage) {
      this.naviguer(this.filtresActuels.nom, this.filtresActuels.categorie, this.pageActuelle + 1);
      this.scrollToTop();
    }
  }

  pagePrecedente(): void {
    if (this.pageActuelle > 0) {
      this.naviguer(this.filtresActuels.nom, this.filtresActuels.categorie, this.pageActuelle - 1);
      this.scrollToTop();
    }
  }

  private initPaginationListener(): void {
    this.produitService.pagination$
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        if (data) {
          this.estDernierePage = data.last;
          // Synchronise la page locale avec le serveur au cas où
          const p = data.pageable?.pageNumber ?? data.number ?? data.pageNumber;
          if (p !== undefined) this.pageActuelle = p;
        }
      });
  }

  private checkAuth(): void {
    const userId = this.route.snapshot.paramMap.get('id');
    const user = this.authService.getUser();
    if (user && userId && userId !== user.id.toString()) this.authService.logout();
  }

  private scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

interface SearchQuery { nom: string; categorie: string; }