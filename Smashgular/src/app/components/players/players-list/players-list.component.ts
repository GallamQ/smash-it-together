// ! IMPORTS ! \\

import { Component, inject, OnInit } from '@angular/core';
import { PlayersService } from '../../../services/players.service';
import { Router } from '@angular/router';



// ! COMPONENTS ! \\

@Component({
  selector: 'app-players-list',
  imports: [],
  templateUrl: './players-list.component.html',
  styleUrl: './players-list.component.css'
})



// ! EXPORTS ! \\

export class PlayersListComponent implements OnInit {
  players: any[] = [];

  private playersService = inject(PlayersService);
  private router = inject(Router);

  ngOnInit(): void {
    this.playersService.getPlayers().subscribe({
      next: (data) => {
        this.players = data;
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des joueurs : ', err);
      }
    });
  }

  navigateToPlayerStats(playerId: string): void {
    this.router.navigate(['/players', playerId]);
  }


  navigateToHome(): void {
    this.router.navigate(['/']);
  }

  navigateToCreatePlayer(): void {
    this.router.navigate(['/players/create']);
  }
}