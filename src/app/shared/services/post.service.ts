import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Ipost } from '../models/post';

@Injectable({
  providedIn: 'root'
})
export class PostService {
BASE_URL =environment.BASE_URL
POST_URL = `${this.BASE_URL}/posts.json`

  constructor(private http:HttpClient) { }

  private emitNewSub:Subject<Ipost> = new Subject<Ipost>()
  private emitRmoveSub:Subject<string> = new Subject<string>()
  private emitEditSub:Subject<Ipost> = new Subject<Ipost>()
  private emitUpdatedSub:Subject<Ipost> =new Subject<Ipost>()
  emitNewPost$:Observable<Ipost> = this.emitNewSub.asObservable()
  emitRemoveObs$:Observable<string> = this.emitRmoveSub.asObservable()
  emitEditObs$:Observable<Ipost> = this.emitEditSub.asObservable()
  emitupdatedObs:Observable<Ipost> = this.emitUpdatedSub.asObservable()

  emitUpdatePost(post : Ipost){
    this.emitUpdatedSub.next(post)
  }

  emitEditPost(post:Ipost){
    this.emitEditSub.next(post)
  }

  emitRemoveId(id:string){
    this.emitRmoveSub.next(id)
  }

  emitNewPost(post:Ipost){
    this.emitNewSub.next(post)
  }

  fetchAllTodos():Observable<any>{
    return this.http.get<any>(this.POST_URL).pipe(

      map(Obj=>{

        let postArr = [];

        for(const key in Obj){
          postArr.push({...Obj[key],id:key})
        }
        return postArr
      })
    )
  }
  createPost(post:Ipost):Observable<any>{
    return this.http.post<any>(this.POST_URL,post)
  }

  removePost(id:string):Observable<any>{
   let REMOVE_URL = `${this.BASE_URL}/posts/${id}.json`
   return this.http.delete<string>(REMOVE_URL)
  }

  updatePost(post:Ipost):Observable<any>{
    let UPDATE_URL = `${this.BASE_URL}/posts/${post.id}.json`
    return this.http.patch<any>(UPDATE_URL,post)
  }
  

}
