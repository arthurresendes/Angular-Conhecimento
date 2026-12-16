import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  title = "Teste"
  constructor(private router: Router) {}

  irParaHome(){
    this.router.navigate(['/'])
  }
}
