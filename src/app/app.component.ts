import { Component, inject, OnInit } from '@angular/core';
import { LoaderService } from './shared/services/loader.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
isLoading:boolean = false;

  title = 'CwS';
  isOpen:boolean = false

 private loaderService = inject(LoaderService)

  ngOnInit(): void {
    this.loaderService.loadingObs$.subscribe(res=>{
      this.isLoading = res
    })
  }
}
