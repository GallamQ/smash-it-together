// ! EXPORTS ! \\

import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from "./components/shared/footer/footer.component";
import { FooterService } from './services/footer.service';



// ! COMPONENTS ! \\

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})



// ! EXPORTS ! \\

export class AppComponent {

  // ? FOOTER ? \\
  footerText: string = 'Bienvenue sur Smash It Together !';

  private footerService = inject(FooterService);

  updateFooterText(newText: string): void {
    this.footerText = newText;
  }

  ngOnInit(): void {
    this.footerService.footerText$.subscribe(text => {
      this.footerText = text;
    })
  }

}
