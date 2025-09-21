import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { HomeComponent } from './component/home/home.component';
import { AboutComponent } from './component/about/about.component';
import { PortofolioComponent } from './component/portofolio/portofolio.component';
import { ContactComponent } from './component/contact/contact.component';

export const routes: Routes = [
    {path:'', component:HomeComponent,title:'Home' },
    {path:'home', component:HomeComponent,title:'Home' },
    {path:'about', component:AboutComponent,title:'About'},
    {path:'portofolio', component:PortofolioComponent,title:'Portofolio'},
    {path:'contact', component:ContactComponent,title:'Contact'},
  
];
