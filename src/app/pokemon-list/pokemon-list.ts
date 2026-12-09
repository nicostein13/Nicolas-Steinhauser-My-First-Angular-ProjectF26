import {Component, input, output, inject, computed, signal} from '@angular/core';
import Pokemon from '../shared/model/pokemon';
import { PokemonListItem } from '../pokemon-list-item/pokemon-list-item';
import { PokemonEvent } from '../pokemon-event';
import { PokemonService } from '../services/pokemon';
import {RouterLink} from '@angular/router';
import {Preferences} from '../services/preferences';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import {MatSnackBar} from '@angular/material/snack-bar';



@Component({
  imports: [
    PokemonListItem, MatPaginatorModule
  ],
  selector: 'app-pokemon-list',
  styleUrl: './pokemon-list.css',
  templateUrl: './pokemon-list.html',
})
export class PokemonList {

  private PokemonService = inject(PokemonService);

  protected preferences = inject(Preferences);

  private snackBar = inject(MatSnackBar);

  pokemonList = computed(() => {
    const term = this.preferences.searchTerm().trim().toLowerCase();
    return this.PokemonService.pokemonList().filter(p =>
      p.name.toLowerCase().includes(term)
    );
  });

  pageIndex = signal(0);
  pageSize = signal(10);

  total = computed(() => this.pokemonList().length)

  pagedPokemon = computed(() => {
    const start = this.pageIndex() * this.pageSize();
    return this.pokemonList().slice(start, start + this.pageSize())
  })

  onPage(e : PageEvent){
    this.pageIndex.set(e.pageIndex);
    this.pageSize.set(e.pageSize)
  }

  pokemonWithActive = this.PokemonService.pokemonWithActive;

  activeCount = this.PokemonService.activeCount;

  isLoading = this.PokemonService.isLoading;

  error = this.PokemonService.error;

  onRemove(id: number){
    this.PokemonService.removePokemon(id);
    this.snackBar.open('Pokemon removed', 'OK', { duration: 2000 });
  }
  onSearch(event: Event) {
    this.preferences.searchTerm.set((event.target as HTMLInputElement).value);
    this.pageIndex.set(0);
  }

  protected readonly PokemonListItem = PokemonListItem;

}
