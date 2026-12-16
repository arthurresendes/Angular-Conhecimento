import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomeComponent } from './components/home/home.component';

@Component({
  selector: 'mini-projeto',
  standalone: true,
  imports: [RouterOutlet, HomeComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
  /*template: `
    <h1>Olá</h1>
    <p> Teste</p>
  `
  */
})
export class AppComponent {
  title = 'Projeto aulao';
}
