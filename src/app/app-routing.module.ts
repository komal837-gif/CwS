import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TodoDashboardComponent } from './shared/compoents/todo-dashboard/todo-dashboard.component';
import { PostDashboardComponent } from './shared/compoents/post-dashboard/post-dashboard.component';
import { StudentDashboardComponent } from './shared/compoents/student-dashboard/student-dashboard.component';

const routes: Routes = [
  {
    path:'todo',
    component:TodoDashboardComponent
  },
  {
    path:'post',
    component:PostDashboardComponent
  },
  {
    path:'student',
    component:StudentDashboardComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
