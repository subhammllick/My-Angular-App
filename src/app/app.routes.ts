import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Aboutus } from './aboutus/aboutus';
import { Service } from './service/service';
import { Contactus } from './contactus/contactus';

export const routes: Routes = [
    {path:"",component:Home},
    {path:"about-us",component:Aboutus},
    {path:"services",component:Service},
    {path:"contact-us",component:Contactus},
    
];
