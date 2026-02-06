import { Component, Input, OnInit } from '@angular/core';
import { Itodo } from '../../models/todo';
import { TodoService } from '../../services/todo.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmedComponent } from '../get-confirmed/get-confirmed.component';
import { filter, switchMap } from 'rxjs';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
 @Input() todoInfo:Array<Itodo> = []
  constructor(private todoService:TodoService,
    private matDialog:MatDialog,
    private snack:SnackBarService
  ) { }

  ngOnInit(): void {
  }

  onRemove(todo:Itodo){
    let matConfig = new MatDialogConfig()
    matConfig.disableClose = true;
    matConfig.width = '500px';
    matConfig.data=`Are you sure, You want to remove this todo item with id ${todo.todoId}`
    let matDialogRef = this.matDialog.open(GetConfirmedComponent,matConfig)
    matDialogRef.afterClosed()
      .pipe(
        filter(res=> res === true),
        switchMap(()=>{
          return this.todoService.removeTodo(todo.todoId)
        })
      )
      .subscribe({
        next:data=>{
          this.snack.ShowSuccessMsg(`The todo item with id ${todo.todoId} is removed successfully!!!`)
          this.todoService.emitRemoveTodo(todo.todoId)
        },
        error:err=>{
          this.snack.showErrMsg(err)
        }
      })

      
  }

  onEdit(todo:Itodo){
    this.todoService.emitEditTodo(todo)
  }

  trackById(index:number,todo:Itodo){
    return todo.todoId
  }

}
