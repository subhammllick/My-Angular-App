import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { NavBar } from './nav-bar/nav-bar';
import { Body } from './body/body';
import { Footer } from './footer/footer';
import { Banner } from './banner/banner';

@Component({
  selector: 'app-root',
  imports: [Header,NavBar,Banner,Body,Footer,RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-angular-app');
}
