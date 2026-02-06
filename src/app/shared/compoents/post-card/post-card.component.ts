import { Component, Input, OnInit } from '@angular/core';
import { Ipost } from '../../models/post';
import { PostService } from '../../services/post.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmedComponent } from '../get-confirmed/get-confirmed.component';
import { filter, switchMap } from 'rxjs';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
  @Input() post!:Ipost
    constructor(private postService:PostService,
      private matDialog:MatDialog,
      private snack:SnackBarService
    ) { }

  ngOnInit(): void {
  }

  onRemove(post:Ipost){
    let matConfig = new MatDialogConfig()
    matConfig.width = '500px',
    matConfig.disableClose = true;
    matConfig.data = `Are you sure you want to remove this post with id ${post.id}`
    let matDialogRef = this.matDialog.open(GetConfirmedComponent,matConfig)
    matDialogRef.afterClosed()
      .pipe(
        filter(res=>res === true),
        switchMap(()=>{
          return this.postService.removePost(post.id)
        })
      ).subscribe({
        next:data=>{
          this.snack.ShowSuccessMsg(`The post with id ${post.id} is removed successfully!!!`)   
          this.postService.emitRemoveId(post.id)    
         },
         error:err=>{
          this.snack.showErrMsg(err)
         }
      })
      
  }

onEdit(post:Ipost){
 this.postService.emitEditPost(post)
}
}
