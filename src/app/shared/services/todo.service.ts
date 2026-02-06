import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/internal/operators/map';
import { environment } from 'src/environments/environment';
import { Itodo } from '../models/todo';
import { Observable, Subject } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class TodoService {
BASE_URL = environment.BASE_URL
TODO_URL = `${this.BASE_URL}/todos.json`

  constructor(private http:HttpClient) { }

private emitTodoSub$:Subject<Itodo> = new Subject<Itodo>()
private emitRemoveSub$:Subject<string> = new Subject<string>()
private emitEditSub$:Subject<Itodo> = new Subject<Itodo>()
private emitUpdateSub$:Subject<Itodo> = new Subject<Itodo>()
emitTodoObs$:Observable<Itodo> = this.emitTodoSub$.asObservable()
emitRemoveObs$:Observable<string> = this.emitRemoveSub$.asObservable()
emitEditObs$:Observable<Itodo> = this.emitEditSub$.asObservable()
emitUpdateObs$:Observable<Itodo> = this.emitUpdateSub$.asObservable()

emitUpdateTodo(todo:Itodo){
  this.emitUpdateSub$.next(todo)
}

emitEditTodo(todo:Itodo){
  this.emitEditSub$.next(todo)
}

emitRemoveTodo(id:string){
  this.emitRemoveSub$.next(id)
}

emitNewTodo(todo:Itodo){
  this.emitTodoSub$.next(todo)
}

  fetchAllTodo(){
   return this.http.get<any>(this.TODO_URL).pipe(
      map(Obj=>{
        let TodoArr = []

        for(const key in Obj){
          TodoArr.push({...Obj[key],todoId:key})
        }

        return TodoArr
      })
    )
  }

  createTodo(todo:Itodo):Observable<any>{
    return this.http.post<any>(this.TODO_URL,todo)
  }

  removeTodo(id:string):Observable<string>{
    let REMOVE_URL = `${this.BASE_URL}/todos/${id}.json`
    return this.http.delete<string>(REMOVE_URL)
  }

  updateTodo(todo:Itodo):Observable<Itodo>{
    let UPDATE_URL= `${this.BASE_URL}/todos/${todo.todoId}.json`
    return this.http.patch<Itodo>(UPDATE_URL,todo)
}
}
