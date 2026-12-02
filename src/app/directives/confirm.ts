import {Directive, input, output} from '@angular/core';

@Directive({
  selector: '[appConfirm]',
  host: {
    '(click)': 'ask()',
  },
})
export class Confirm {
  question = input('Are you sure you want to delete this Pokemon?', { alias: 'appConfirm' });
  confirmed = output<void>();

  ask(){
    if(confirm(this.question())){
      this.confirmed.emit();
    }
  }
}
