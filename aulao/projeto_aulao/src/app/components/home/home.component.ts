import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AulaoService } from '../../services/aulao.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  messageHttp: any = null
  messageErro: String = ""
  constructor(private router: Router, private service: AulaoService){
    this.service.getHelloWorld().subscribe(
      (data) => {
        this.messageHttp = data;
      },
      (error) => {
        this.messageErro = "Erro ao conectar com a api"
      }
    )
  }

  irParaFooter(){
    this.router.navigate(['/footer']);
  }

  trocarMessage: boolean = false;
  alerta(){
    if(this.trocarMessage){
      alert("Não sai clicando em tudo por ai");
      this.trocarMessage = false;
    }else{
      alert("Ta de brincadeira ne");
      this.trocarMessage = true;
    }
  }

  // signal é parecido com o useState do react
  contador =  signal(0);
  incrementar(){
    this.contador.update(contador => contador+ 1);
  }
  zerar(){
    this.contador.set(0);
  }
  decrementar(){
    if(this.contador() == 0){
      alert("Valor zerado")
    }else{
      this.contador.update(contador => contador- 1);
    }
  }

  value = 10;
  listaItens = ["Teste1", "Teste2", "Teste3"];

  valorMultiplicacao: number = 5;
  valoresTabuada10: number[] = [1,2,3,4,5,6,7,8,9,10]


  catURL = "https://static.vecteezy.com/ti/vetor-gratis/p1/49753728-teste-folha-projeto-isolado-em-branco-fundo-vetor.jpg";
}
