import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoaderService {

  constructor() { }

  private loadingState$:Subject<boolean> = new Subject<boolean>()

  loadingObs$:Observable<boolean> = this.loadingState$.asObservable()

  loadingStatement(flag:boolean){
    this.loadingState$.next(flag)
  }
}
