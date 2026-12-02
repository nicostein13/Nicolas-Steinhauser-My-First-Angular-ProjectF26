import {effect, Service, signal} from '@angular/core';

@Service()
export class Preferences {
  private storageKey = 'pokemon-app.searchTerm';
  searchTerm = signal<string>(this.load());

  constructor(){
    effect(() => {
      try{ localStorage.setItem(this.storageKey, JSON.stringify(this.searchTerm()));
      }catch{ /* blocked: keep working in memory */}
    });
  }

  private load() {
    try { return JSON.parse(localStorage.getItem(this.storageKey) ?? '""'); }
    catch  {return ''; }
  }
}
