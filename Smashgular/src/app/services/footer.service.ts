// ! IMPORTS ! \\

import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';



// ! INJECTABLES ! \\

@Injectable({
  providedIn: 'root'
})



// ! EXPORTS ! \\

export class FooterService {

  private footerTextSubject = new BehaviorSubject<string>('Bienvenue sur Smash It Together !');
  footerText$ = this.footerTextSubject.asObservable();

  updateFooterText(newText: string): void {
    this.footerTextSubject.next(newText);
  }
}
