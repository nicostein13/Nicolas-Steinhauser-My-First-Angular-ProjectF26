import {afterNextRender, Component, ElementRef, inject, input, OnInit, viewChild} from '@angular/core';
import {ReactiveFormsModule, FormBuilder, Validators, AbstractControl} from '@angular/forms';
import { PokemonService } from '../services/pokemon';
import { Router, RouterLink } from '@angular/router';
import {MatFormField, MatLabel} from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import {MatSnackBar} from '@angular/material/snack-bar';

export function capitalizedValidator(control: AbstractControl){
  const value: string = control.value;

  if(value !== '' && value[0] !== value[0].toUpperCase()){
   return { notCapitalized: true };
  }
  return null;
}

export function differentTypesValidator(group: AbstractControl){
  const primary = group.get('primaryType')?.value;
  const secondary = group.get('secondaryType')?.value;

  if(primary !== '' && primary === secondary){
    return { sameTypes: true };
  }
  return null;
}

@Component({
  imports: [ReactiveFormsModule, MatButtonModule, MatSelectModule, MatFormFieldModule, MatInputModule, MatFormField, MatLabel, RouterLink],
  selector: 'app-pokemon-form',
  styleUrl: './pokemon-form.css',
  templateUrl: './pokemon-form.html',
})
export class PokemonForm implements OnInit{

  private fb = inject(FormBuilder);

  private snackBar = inject(MatSnackBar);

  types = ['Normal', 'Fire', 'Water', 'Grass', 'Electric', 'Ice', 'Fighting', 'Poison', 'Ground',
    'Flying', 'Psychic', 'Bug', 'Rock', 'Ghost', 'Dragon', 'Dark', 'Steel', 'Fairy'];

  pokemonForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3), capitalizedValidator]],
    passive: ['', Validators.required],
    primaryType: ['', Validators.required],
    secondaryType: [''],
    region: ['', Validators.required]
  },
    { validators: differentTypesValidator }
    )

  private service = inject(PokemonService);
  private router = inject(Router);

  id = input.required<string>();

  ngOnInit(): void{
    if(this.id()){
      const pokemon = this.service.pokemonList().find(p => p.id === Number(this.id()))
      if(pokemon){
        this.pokemonForm.patchValue(pokemon);
      }
    }
  }
  onSubmit(): void {
    if (this.pokemonForm.invalid) return;
    const value = this.pokemonForm.getRawValue();

    if (this.id()) {
      const pokemon = this.service.pokemonList().find(p => p.id === Number(this.id()));
      this.service.updatePokemon({...pokemon!, ...value});
      this.snackBar.open('Pokemon updated', 'OK', { duration: 2000 });
    } else {
      this.service.addPokemon({
        height: 0,
        image: '',
        status: 'active',
        weight: 0,
        id: Date.now(), ...value
      });
      this.snackBar.open('Pokemon added', 'OK', { duration: 2000 });

    }
    this.pokemonForm.reset({name: '', passive: '', primaryType: '', secondaryType: '', region: ''});
    this.router.navigate(['/pokemon']);
  }

  private firstField = viewChild<ElementRef<HTMLInputElement>>('firstField');

  //Not in ngOnInit because the input does not exist in the DOM until Angular rendered the template.
  constructor(){
    afterNextRender(() =>{
      this.firstField()?.nativeElement.focus();
    })
  }
}
