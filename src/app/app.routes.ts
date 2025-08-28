import { Routes } from '@angular/router';

import {HomePageComponent} from './feature/home-page/home-page.component';
import {LoginComponent} from './auth/components/login/login.component';
import {RegisterComponent} from './auth/components/register/register.component';
import {FogotPasswordComponent} from './auth/components/fogot-password/fogot-password.component';
import {ResetPasswordComponent} from './auth/components/reset-password/reset-password.component';
import {VerifyOtpComponent} from './auth/components/verify-otp/verify-otp.component';



export const routes: Routes = [
  {path: '',redirectTo: 'taskflow', pathMatch: 'full'},
  {
    path: 'taskflow', children:[
      {path: '',redirectTo: 'home', pathMatch: 'full'},
      {path: 'home', component: HomePageComponent},
      {
        path:'auth',children: [

          {path:'login',component:LoginComponent},
          {path:'register',component:RegisterComponent},
          {path:'reset-password',component:ResetPasswordComponent},
          {path:'forgot-password', component:FogotPasswordComponent},
          {path:'verify-otp',component:VerifyOtpComponent},
          {path:'',redirectTo:'login',pathMatch:'full'}
        ]
      },
      {path:'**',redirectTo:'',pathMatch:'full'}
    ]
  },
  {path:'**',redirectTo:'taskflow/home',pathMatch:'full'}



];
