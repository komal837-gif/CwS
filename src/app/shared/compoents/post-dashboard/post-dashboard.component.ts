import { Component, OnInit } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Ipost } from '../../models/post';
import { PostService } from '../../services/post.service';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {
  postArr:Array<Ipost> = []

  constructor(private postService:PostService) { }

  ngOnInit(): void {
    this.fetchAllStudents()
    this.getNewPost()
    this.getRemoveId()
    this.getUpdatedObj()
    
  }

  fetchAllStudents(){
       this.postService.fetchAllTodos().subscribe(res=>{
      this.postArr = res
    })
  }

  getNewPost(){
    this.postService.emitNewPost$.subscribe(res=>{
      this.postArr.push(res)
      console.log(res)
    })
  }

  getRemoveId(){
    this.postService.emitRemoveObs$.subscribe(res=>{
      let getIndex = this.postArr.findIndex(post=> post.id === res)
      this.postArr.splice(getIndex,1)
    })
  }

  getUpdatedObj(){
    this.postService.emitupdatedObs.subscribe(res=>{
      let getIndex = this.postArr.findIndex(post=> post.id === res.id)
      this.postArr[getIndex] = res
    })
  }

  trackById(index:number,post:Ipost){
    return post.id
  }

}
