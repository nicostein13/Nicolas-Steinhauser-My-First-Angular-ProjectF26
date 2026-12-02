import { Component, inject, computed } from '@angular/core';
import {Saved} from '../services/saved';
import { PokemonService } from '../services/pokemon';
import {RouterLink} from '@angular/router';
import {TitleCasePipe} from '@angular/common';
@Component({
  imports: [
    RouterLink,
    TitleCasePipe
  ],
  selector: 'app-saved-list',
  styleUrl: './saved-list.css',
  templateUrl: './saved-list.html',
})
export class SavedList {
  private savedService = inject(Saved);
  private pokemonService = inject(PokemonService);

  savedPokemon = computed(() =>
  this.pokemonService.pokemonList().filter(p => this.savedService.savedIds().includes(p.id))
  );
}
