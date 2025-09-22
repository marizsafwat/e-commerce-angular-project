import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { MainContentComponent } from './main-content/main-content.component';
import { ProductDetailsComponent } from './main-content/product-details/product-details.component';
import { authChildGuard, authGuard } from './guards/auth.guard';
import { deactivateGuard } from './guards/deactivate.guard';
import { HomeComponent } from './home/home.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {path:'home',component:HomeComponent,canActivate:[authGuard],},
  {
    path: 'shop',
    component: MainContentComponent,
    canActivate:[authGuard],
    canActivateChild:[authChildGuard],
    children: [
      { path: ':id', component: ProductDetailsComponent,canDeactivate:[deactivateGuard] }],
  },
  //   {
  //   path: 'shop/:id',
  //   component: ProductDetailsComponent,

  // },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
