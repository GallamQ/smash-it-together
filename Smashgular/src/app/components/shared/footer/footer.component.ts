// ! IMPORTS ! \\

import { Component, Input } from '@angular/core';



// ! COMPONENTS ! \\

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})



// ! EXPORTS ! \\

export class FooterComponent {
  @Input() dynamicText: string = '';
}
