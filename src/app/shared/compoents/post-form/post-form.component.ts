import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { PostService } from '../../services/post.service';
import { SnackBarService } from '../../services/snack-bar.service';
import { Ipost } from '../../models/post';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {
  postForm!:FormGroup;
  editId!:string
  isInEditMode:boolean = false
  constructor(private postService:PostService,
    private snack:SnackBarService
  ) { }

  ngOnInit(): void {

    this.createForm()
     this.patchValue()
  }

  createForm(){
    this.postForm = new FormGroup({
      title:new FormControl(null,[Validators.required]),
      body:new FormControl(null,[Validators.required]),
      userId:new FormControl(null,[Validators.required])
    })
  }

  OnSubmit(){
    if(this.postForm.valid){
      let postObj = this.postForm.value;
      this.postService.createPost(postObj).subscribe({
        next:data=>{
          this.postForm.reset()
          this.snack.ShowSuccessMsg(`The todo Item with id ${data.name} is added successfully!!`)
          this.postService.emitNewPost({...postObj,id:data.name})
        },
        error:err=>{
          this.snack.showErrMsg(err)
        }
      })
    }
  }

  patchValue(){
  
     this.postService.emitEditObs$.subscribe(res=>{
      if(res){
        this.isInEditMode = true
        this.editId = res.id
        this.postForm.patchValue(res)
      }
    })
  
}

  OnUpdate(){
    if(this.postForm.valid){
       let updatedObj:Ipost = {
      ...this.postForm.value,
      id:this.editId
    }

    this.postService.updatePost(updatedObj).subscribe({
      next:data=>{
        this.postForm.reset()
        this.isInEditMode=false
        this.postService.emitUpdatePost(updatedObj)
        this.snack.ShowSuccessMsg(`The post with id ${data.id}`)
      },
      error:err=>{
        this.snack.showErrMsg(err)
      }
    })
    }
   }
  }


