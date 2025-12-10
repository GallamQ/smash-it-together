// ! IMPORTS ! \\

import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PlayersService } from '../../../services/players.service';



// ! COMPONENTS ! \\

@Component({
  selector: 'app-player-stats',
  imports: [],
  templateUrl: './player-stats.component.html',
  styleUrl: './player-stats.component.css'
})



// ! EXPORTS ! \\

export class PlayerStatsComponent implements OnInit {
  playerId: string | null = null;
  playerStats: any = null;

  private route = inject(ActivatedRoute);
  private playersService = inject(PlayersService);
  private router = inject(Router);


  ngOnInit(): void {
    this.playerId = this.route.snapshot.paramMap.get('id');
    if (this.playerId) {
      this.playersService.getPlayerStats(this.playerId).subscribe({
        next: (data) => {
          this.playerStats = data;
        },
        error: (err) => {
          console.error('Erreur lors de la récupération des statistiques du joueur :', err);
        }
      });
    }
  }

  navigateToPlayersList(): void {
    this.router.navigate(['/players']);
  }
}
