import { Routes } from '@angular/router';
import { ProductComponent } from './components/product-component/product-component';
import { HomeComponent } from './components/home-component/home-component';
import { MainLayout } from './layout/main-layout/main-layout';
import { LoginComponent } from './components/login-component/login-component';


export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: 'home', component: HomeComponent },
      { path: 'product', component: ProductComponent }
    ]
  },

  // 🔴 NO header/footer here
  {
    path: 'login', component: LoginComponent
  }
  
//     //  { path: 'product', component: ProductComponent },
//     // { path: 'home', component: HomeComponent },
//     // { path: '', redirectTo: 'home', pathMatch: 'full' }
];