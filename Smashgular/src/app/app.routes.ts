// ! IMPORTS ! \\

import { Routes } from '@angular/router';
import { MainMenuComponent } from './components/main-menu/main-menu.component';
import { PlayersListComponent } from './components/players/players-list/players-list.component';
import { PlayerStatsComponent } from './components/players/player-stats/player-stats.component';
import { CreatePlayerComponent } from './components/players/create-player/create-player.component';



// ! EXPORTS ! \\

export const routes: Routes = [
    {
        path: '',
        component: MainMenuComponent
    },
    {
        path: 'players',
        component: PlayersListComponent
    },
    {
        path: 'players/create',
        component: CreatePlayerComponent
    },
    {
        path: 'players/:id',
        component: PlayerStatsComponent
    },
    {
        path: '**',
        redirectTo: ''
    }
];
