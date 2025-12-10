// ! IMPORTS ! \\

import { Component, inject, OnInit } from '@angular/core';
import { CharactersResponse, PlayersService } from '../../../services/players.service';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { passwordValidator } from '../../../validators/password.validator';



// ! COMPONENTS ! \\

@Component({
  selector: 'app-create-player',
  imports: [
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './create-player.component.html',
  styleUrl: './create-player.component.css'
})



// ! EXPORTS ! \\

export class CreatePlayerComponent implements OnInit {
  characters: any[] = [];

  private playersService = inject(PlayersService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  playerForm: FormGroup = this.fb.group({
    firstName: ['', [Validators.required, Validators.minLength(1)]],
    lastName: ['', [Validators.required, Validators.minLength(1)]],
    username: ['', [Validators.required, Validators.minLength(1)]],
    birthDate: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, passwordValidator()]],
    favoriteCharacter: ['', Validators.required],
  });

  ngOnInit(): void {
    this.playersService.getCharacters(86).subscribe({
      next: (data: CharactersResponse) => {
        this.characters = data.characters;
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des personnages : ', err);
      }
    });
  }

  createPlayer(): void {
    if (this.playerForm.invalid) {
      console.error('Formulaire invalide !');
      return;
    }

    this.playersService.createPlayer(this.playerForm.value).subscribe({
      next: () => {
        alert('Joueur créé avec succès !');
        this.router.navigate(['/players']);
      },
      error: (err) => {
        console.error('Erreur lors de la création du joueur : ', err);
      }
    });
  }

  getPasswordErrorMessage(): string {
    const passwordControl = this.playerForm.get('password');
    if (!passwordControl || !passwordControl.errors) {
      return '';
    }

    const errorMessages: string[] = [];

    if (passwordControl.errors['required']) {
      errorMessages.push('être renseigné');
    }
    if (passwordControl.errors['minlength']) {
      errorMessages.push('contenir au moins 8 caractères');
    }
    if (passwordControl.errors['uppercase']) {
      errorMessages.push('contenir au moins une majuscule');
    }
    if (passwordControl.errors['number']) {
      errorMessages.push('contenir au moins un chiffre');
    }
    if (passwordControl.errors['special']) {
      errorMessages.push('contenir au moins un caractère spécial (@ $ ! ù * ? # &)');

    }

    return `Le mot de passe doit ${errorMessages.join(', ')}.`;
  }


  navigateToPlayersList(): void {
    this.router.navigate(['/players']);
  }
}