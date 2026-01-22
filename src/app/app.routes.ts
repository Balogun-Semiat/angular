import { Routes } from '@angular/router';
import { HomeComponent } from './(landing-page)/home/home.component';
import { AboutComponent } from './about/about.component';
import { MissionComponent } from './(landing-page)/mission/mission.component';
import { Section2Component } from './(landing-page)/section2/section2.component';
import { ProductListComponent } from './product/product-list/product-list.component';
import { SingleProductComponent } from './product/single-product/single-product.component';
import { LoginComponent } from './auth/login/login.component';
import { SignupComponent } from './auth/signup/signup.component';
import { DashboardComponent } from './auth/dashboard/dashboard.component';
import { unAuthGuardGuard } from './un-auth-guard.guard';
import { HttpsComponent } from './https/https.component';

export const routes: Routes = [
    {path:'', redirectTo:"/home", pathMatch:'full'},
    {path:'home', component: HomeComponent},
    {path:'about', component:AboutComponent},
    {path:'mission', component:MissionComponent},
    {path:'contact', component:Section2Component},
    {path:'products', component:ProductListComponent},
    {path:'products/:id', component:SingleProductComponent},
    {path:'login', canActivate:[unAuthGuardGuard], component:LoginComponent},
    {path:'register', canActivate:[unAuthGuardGuard], component:SignupComponent},
    {path:'dashboard', component:DashboardComponent},
    {path:'http', component:HttpsComponent},
];
