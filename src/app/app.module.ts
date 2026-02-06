import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TodoDashboardComponent } from './shared/compoents/todo-dashboard/todo-dashboard.component';
import { TodoListComponent } from './shared/compoents/todo-list/todo-list.component';
import { TodoFormComponent } from './shared/compoents/todo-form/todo-form.component';
import { StudentDashboardComponent } from './shared/compoents/student-dashboard/student-dashboard.component';
import { StudentTableComponent } from './shared/compoents/student-table/student-table.component';
import { StudentFormComponent } from './shared/compoents/student-form/student-form.component';
import { PostDashboardComponent } from './shared/compoents/post-dashboard/post-dashboard.component';
import { PostFormComponent } from './shared/compoents/post-form/post-form.component';
import { PostCardComponent } from './shared/compoents/post-card/post-card.component';
import { GetConfirmedComponent } from './shared/compoents/get-confirmed/get-confirmed.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http'; 
import { MaterialModule } from './shared/modules/material/material.module';
import { ReactiveFormsModule } from '@angular/forms';
import { LoaderInterceptor } from './shared/interceptor/loader.interceptor';
import { RouterModule } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';


@NgModule({
  declarations: [
    AppComponent,
    TodoDashboardComponent,
    TodoListComponent,
    TodoFormComponent,
    StudentDashboardComponent,
    StudentTableComponent,
    StudentFormComponent,
    PostDashboardComponent,
    PostFormComponent,
    PostCardComponent,
    GetConfirmedComponent,
    
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    MaterialModule,
    ReactiveFormsModule,
    RouterModule,
    AppRoutingModule,
    NgbModule
  
  ],
  providers: [
    {
      provide:HTTP_INTERCEPTORS,
      useClass:LoaderInterceptor,
      multi:true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
