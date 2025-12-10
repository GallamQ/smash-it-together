// ! IMPORTS ! \\

import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FooterComponent } from "../shared/footer/footer.component";
import { FooterService } from '../../services/footer.service';
import { Router } from '@angular/router';



// ! COMPONENTS ! \\

@Component({
  selector: 'app-main-menu',
  imports: [
    CommonModule,
    FooterComponent
],
  templateUrl: './main-menu.component.html',
  styleUrl: './main-menu.component.css'
})



// ! EXPORTS ! \\

export class MainMenuComponent {

  // ? MANIPULATION DU DOM SUR L'ÉLÉMENT "MENU-ITEM-MIDDLE" ? \\

  private footerService = inject(FooterService);

  middleBoxBorder: string = 'transparent';

  updateMiddleBoxShaddow(color: string): void {
    this.middleBoxBorder = color;
  }

  resetMiddleBoxShadow(): void {
    this.middleBoxBorder = 'transparent';
  }

  hoveredElement: string | null = null;
  isAnimating: boolean = false;
  footerText: string = '';

  updateHoveredElement(element: string): void {
    this.hoveredElement = element;
    this.updateFooterText(element);
    this.resetAnimation();
  }

  resetHoveredElement(): void {
    this.hoveredElement = null;
    this.footerService.updateFooterText('Bienvenue sur Smash It Together !');
  }

  resetAnimation(): void {
    this.isAnimating = false;
    setTimeout(() => {
      this.isAnimating = true;
    }, 10);
  }

  updateFooterText(element: string): void {
    switch (element) {
      case 'top-left':
        this.footerService.updateFooterText("Nouvelle partie");
        break;
      case 'top-right':
        this.footerService.updateFooterText("Historique des parties");
        break;
      case 'bottom-left':
        this.footerService.updateFooterText("Liste des joueurs");
        break;
      case 'bottom-right':
        this.footerService.updateFooterText("TBD");
        break;
      default:
        this.footerService.updateFooterText('');
    }
  }

  // ? ROUTING ? \\

  private router = inject(Router);

  navigateToPlayersList(): void {
    this.router.navigate(['/players']);
  }
}
