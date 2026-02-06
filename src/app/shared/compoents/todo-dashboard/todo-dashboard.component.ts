import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../models/todo';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {
todoArr:Array<Itodo> = []
  constructor(private todoService:TodoService) { }

  ngOnInit(): void {

    this. fetchTodos()
    this.getNewTodo()
    this.getRemoveId()
    this.getUpdatedTodo()
  }

  fetchTodos(){
      this.todoService.fetchAllTodo().subscribe(res=>{
      this.todoArr = res
    })
  }
  
    getNewTodo(){
      this.todoService.emitTodoObs$.subscribe(data=>{
        this.todoArr.push(data)
      })
    }

    getRemoveId(){
      this.todoService.emitRemoveObs$.subscribe(id=>{
        let getIndex = this.todoArr.findIndex(todo=>todo.todoId === id)
        this.todoArr.splice(getIndex,1)
      })
    }

    getUpdatedTodo(){
      this.todoService.emitUpdateObs$.subscribe(res=>{
        let getIndex = this.todoArr.findIndex(todo=>todo.todoId === res.todoId)
        this.todoArr[getIndex] = res
      })
    }

    
}
