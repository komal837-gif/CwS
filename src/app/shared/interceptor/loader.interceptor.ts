import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { finalize, Observable } from 'rxjs';
import { LoaderService } from '../services/loader.service';

@Injectable()
export class LoaderInterceptor implements HttpInterceptor {

  constructor(private loaderService:LoaderService) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    this.loaderService.loadingStatement(true)

    const reqClone = request.clone({
      setHeaders:{
        "auth": " Token From Local Storage",
        "content-type":"application/json"
      }
    })
    return next.handle(reqClone)
      .pipe(
        finalize(()=>{
          this.loaderService.loadingStatement(false)
        })
      )
  }
}
