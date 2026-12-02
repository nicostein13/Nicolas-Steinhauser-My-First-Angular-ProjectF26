import {Component, input, output, inject, computed} from '@angular/core';
import Pokemon from '../shared/model/pokemon';
import { PokemonListItem } from '../pokemon-list-item/pokemon-list-item';
import { PokemonEvent } from '../pokemon-event';
import { PokemonService } from '../services/pokemon';
import {RouterLink} from '@angular/router';
import {Preferences} from '../services/preferences';


@Component({
  imports: [
    PokemonListItem,
  ],
  selector: 'app-pokemon-list',
  styleUrl: './pokemon-list.css',
  templateUrl: './pokemon-list.html',
})
export class PokemonList {

  private PokemonService = inject(PokemonService);

  protected preferences = inject(Preferences);

  pokemonList = computed(() => {
    const term = this.preferences.searchTerm().trim().toLowerCase();
    return this.PokemonService.pokemonList().filter(p =>
      p.name.toLowerCase().includes(term)
    );
  });

  pokemonWithActive = this.PokemonService.pokemonWithActive;

  activeCount = this.PokemonService.activeCount;

  isLoading = this.PokemonService.isLoading;

  error = this.PokemonService.error;

  onRemove(id: number){
    this.PokemonService.removePokemon(id);
  }
  onSearch(event: Event) {
    this.preferences.searchTerm.set((event.target as HTMLInputElement).value);
  }

  protected readonly PokemonListItem = PokemonListItem;

}
