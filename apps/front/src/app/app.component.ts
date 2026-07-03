import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

import { NxWelcomeComponent } from './nx-welcome.component';

@Component({
  standalone: true,
  imports: [
    RouterModule,
    NxWelcomeComponent,
  ],
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
   naipes = [
    { simbolo: '♦', cor: 'red' },
    { simbolo: '♠', cor: 'black' },
    { simbolo: '♥', cor: 'red' },
    { simbolo: '♣', cor: 'black' }
  ];

  cartas = [
    'A',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    '10',
    'J',
    'Q',
    'K'
  ];

  naipeSelecionado: { simbolo: string; cor: string } | null = null;

  valorSelecionado = '';

 selecionarNaipe(naipe: { simbolo: string; cor: string }): void {
  this.naipeSelecionado = naipe;
}

  selecionarCarta(valor: string): void {
    this.valorSelecionado = valor;
  }

  get cartaSelecionada(): boolean {
  return this.naipeSelecionado !== null &&
         this.valorSelecionado !== '';
}
}
