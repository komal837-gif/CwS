import { Component, OnInit } from '@angular/core';
import { FormControl, FormControlDirective, FormGroup, Validators } from '@angular/forms';
import { TodoService } from '../../services/todo.service';
import { SnackBarService } from '../../services/snack-bar.service';
import { Itodo } from '../../models/todo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
  todoForm!:FormGroup
  isInEditMode:boolean = false;
  editId!:string;
  constructor(private todoService:TodoService,
    private snackBar:SnackBarService
  ) { }

  ngOnInit(): void {
    this.createForm()
    this.onSubmit()
    this.patchValues()
  }

  createForm(){
    this.todoForm = new FormGroup({
      todoItem:new FormControl(null,[Validators.required])
    })
  }

  onSubmit(){
    if(this.todoForm.valid){
      let todoObj = this.todoForm.value;
      this.todoService.createTodo(todoObj).subscribe({
        next:data=>{
          console.log(data)
          this.todoForm.reset()
          this.snackBar.ShowSuccessMsg(`The todo item with id ${data.name} is added successfully!!`)
          this.todoService.emitNewTodo({...todoObj,todoId:data.name})
        },
        error:err=>{
          this.snackBar.showErrMsg(err)
        }
      })
    }
  }

  patchValues(){
    this.todoService.emitEditObs$.subscribe(res=>{
      if(res){
        this.isInEditMode = true;
        this.editId = res.todoId;
        this.todoForm.patchValue(res)
      }
    })
  }

  OnUpdate(){
    if(this.todoForm.valid){
      let updatedObj:Itodo = {
      ...this.todoForm.value,
      todoId:this.editId
    }

    this.todoService.updateTodo(updatedObj).subscribe({
      next:data=>{
        this.isInEditMode = false;
        this.todoForm.reset()
        this.snackBar.ShowSuccessMsg(`The todo item with id ${updatedObj.todoId} is updated successfully!!`)
        this.todoService.emitUpdateTodo(updatedObj)
      },
      error:err=>{
        this.snackBar.showErrMsg(err)
      }
    })
    }
  }

  

}
