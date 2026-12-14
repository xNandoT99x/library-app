import { Directive, input, output, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';

@Directive({
  selector: 'button[appConfirm]',
  host: {
    '(click)': 'openDialog()'
  }
})
export class Confirm {
  message = input.required<string>({ alias: 'appConfirm' });
  confirmed = output<void>();
  dialog = inject(MatDialog);
 openDialog(){
   const dialogRef = this.dialog.open(ConfirmDialog, {
     data: this.message()
   });
   dialogRef.afterClosed().subscribe(result => {
     if (result === true ){
       this.confirmed.emit();
     }
   });
 }
}
