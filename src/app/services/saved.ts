import {effect, inject, Service, signal} from '@angular/core';
import {MatSnackBar} from '@angular/material/snack-bar';

@Service()
export class Saved {
  private storageKey = 'pokemon'
  private saved = signal<number[]>(this.load());
  savedIds = this.saved.asReadonly();
  private snackBar = inject(MatSnackBar);

  constructor(){
    effect(() =>{
      try{ localStorage.setItem(this.storageKey, JSON.stringify(this.saved()));}
      catch{ /* storage full or blocked: keep working in memory */ }
    });
  }

  toggle(id: number){
    const wasSaved = this.isSaved(id);
    this.saved.update(ids =>
      ids.includes(id) ? ids.filter(x => x!== id) : [...ids, id]);
    this.snackBar.open(wasSaved ? 'Pokemon unsaved' : 'Pokemon saved', 'OK', {duration: 2000});
  }

  isSaved(id: number): boolean{
    return this.saved().includes(id);
  }
  private load(): number[]{
    try { return JSON.parse(localStorage.getItem(this.storageKey) ?? '[]'); }
    catch { return []; }
  }
}
