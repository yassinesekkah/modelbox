import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { Catalogue } from './pages/catalogue/catalogue';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, Catalogue],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('modelbox');
}
