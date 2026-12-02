import {effect, Service, signal} from '@angular/core';

@Service()
export class Saved {
  private storageKey = 'pokemon'
  private saved = signal<number[]>(this.load());
  savedIds = this.saved.asReadonly();

  constructor(){
    effect(() =>{
      try{ localStorage.setItem(this.storageKey, JSON.stringify(this.saved()));}
      catch{ /* storage full or blocked: keep working in memory */ }
    });
  }

  toggle(id: number){
    this.saved.update(ids =>
    ids.includes(id) ? ids.filter(x => x!== id) : [...ids, id]);
  }

  isSaved(id: number): boolean{
    return this.saved().includes(id);
  }
  private load(): number[]{
    try { return JSON.parse(localStorage.getItem(this.storageKey) ?? '[]'); }
    catch { return []; }
  }
}
