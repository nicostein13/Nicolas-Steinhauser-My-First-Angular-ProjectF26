import {Directive, inject, input, output} from '@angular/core';
import {ConfirmDialog} from '../confirm-dialog/confirm-dialog';
import {MatDialog} from '@angular/material/dialog';

@Directive({
  selector: '[appConfirm]',
  host: {
    '(click)': 'ask()',
  },
})
export class Confirm {
  question = input('Are you sure you want to delete this Pokemon?', { alias: 'appConfirm' });
  confirmed = output<void>();

  private dialog = inject(MatDialog)

  ask(){
    this.dialog
      .open(ConfirmDialog, { data: { message: this.question() }})
      .afterClosed()
      .subscribe((ok) => {
        if(ok === true) this.confirmed.emit();
      })
  }
}
