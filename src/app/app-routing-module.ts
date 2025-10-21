import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Welcome } from './welcome/welcome';
import { Appareil } from './appareil/appareil';
import { Authentif } from './authentif/authentif';
import { Contact } from './contact/contact';

const routes: Routes = [
  { path: 'home', component: Welcome},
  { path: 'appareils', component: Appareil},
  { path: 'contact', component: Contact},
  { path: 'login', component: Authentif},
  { path: '**', redirectTo: 'home', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
