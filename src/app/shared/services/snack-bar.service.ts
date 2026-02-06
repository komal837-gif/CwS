import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackBarService {

  constructor(private snack:MatSnackBar) { }

   ShowSuccessMsg(msg:string){
      this.snack.open(msg,'Close',{
        horizontalPosition:'left',
        verticalPosition:'top',
        duration:3000
      })
   }

   showErrMsg(err:string){
     this.snack.open(err,'Close',{
        horizontalPosition:'left',
        verticalPosition:'top',
        duration:3000
      })
   }
}
