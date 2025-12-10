// ! IMPORTS ! \\

import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';



// ! INJECTABLES ! \\

@Injectable({
  providedIn: 'root'
})



// ! EXPORTS ! \\

export class PlayersService {

  private http = inject(HttpClient)
  private apiUrl = 'http://localhost:5000/api/players'

  getPlayers(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getPlayerStats(playerId: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${playerId}`);
  }

  getCharacters(limit: number = 100, page: number = 1): Observable<CharactersResponse> {
    return this.http.get<CharactersResponse>(`http://localhost:5000/api/characters`, {
      params: {
        limit: limit.toString(),
        page: page.toString()
      }
    });
  }

  
  createPlayer(player: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, player);
  }
}


export interface CharactersResponse {
  total: number;
  page: number;
  limit: number;
  characters: any[];
}