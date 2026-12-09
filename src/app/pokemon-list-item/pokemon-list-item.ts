import { Component, input, output } from '@angular/core';
import Pokemon from '../shared/model/pokemon';
import { RouterLink } from '@angular/router';
import { PokemonEvent } from '../pokemon-event';
import {PokemonService} from '../services/pokemon';
import {DecimalPipe, SlicePipe, TitleCasePipe, UpperCasePipe} from '@angular/common';
import {StatusLabelPipe} from '../pipes/status-label-pipe';
import {TypeLabelPipe} from '../pipes/type-label-pipe';
import { Highlight } from '../directives/highlight';
import {Confirm} from '../directives/confirm';
import {MatCard, MatCardModule} from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  imports: [RouterLink, Highlight, TitleCasePipe, UpperCasePipe, SlicePipe, DecimalPipe, StatusLabelPipe, TypeLabelPipe, Confirm,
            MatCardModule, MatChipsModule, MatButtonModule, MatIconModule],
  selector: 'app-pokemon-list-item',
  hostDirectives: [
    { directive: Highlight, inputs: ['appHighlight: highlightColor'] },
  ],
  styleUrl: './pokemon-list-item.css',
  templateUrl: './pokemon-list-item.html',
})
export class PokemonListItem {
  pokemon = input.required<Pokemon>();
  expanded = false;
  opened = output<Pokemon>();
  remove = output<number>();

  toggle(): void{
    this.expanded = !this.expanded;
    this.opened.emit(this.pokemon());
  }

  onRemove(){
    this.remove.emit(this.pokemon().id);
  }
}
