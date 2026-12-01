import { Component } from '@angular/core';
import { ProducteLab, PRODUCTES_LAB } from '../producte-lab';

@Component({
  selector: 'app-botiga',
  imports: [],
  templateUrl: './botiga.html',
  styleUrl: './botiga.css',
})
export class Botiga {

  title= 'Botiga de bindings';
  productes : ProducteLab[] = PRODUCTES_LAB; 
  modeCompacte = false;
  carret: number [] = [];
  afegitAlCarret = false;   // Afegeix afegitAlCarret = false a FitxaProducteComponent.

    teEstoc(p: ProducteLab): boolean{
    return p.estoc > 0;
  }

  producteDestacat(p: ProducteLab): boolean{
    return p.preu > 500;
  }

  classesFitxa (p: ProducteLab): string{
    const classes = ['fitxa'];
    if (p.preu > 500) classes.push('destacat');
    if (p.preu < 50) classes.push('oferta');
    if (p.estoc === 0) classes.push ('esgotat');
    return classes.join(' ');
  }

   imatgeSegura (p: ProducteLab) : string {
    return p.imatgeUrl || 'https://placehold.co/300x180?text=Sense+imatge';
  }

  urlFitxa(p: ProducteLab): string {
    return `/producte/${p.id}`;
  }


  /* Crea el mètode afegir(): void que posa afegitAlCarret = true 

  afegir(p: ProducteLab): void {
    if (this.teEstoc(p)) {
      this.carret.push(p.id);
      this.afegitAlCarret = true;

    }
  } */

    afegir(p: ProducteLab): void {
      if (this.teEstoc(p) && !this.alCarret(p)) {
        this.carret.push(p.id);
      }}

  alCarret(p: ProducteLab): boolean {
    return this.carret.includes(p.id);
  }

  treure(p: ProducteLab): void {
    this.carret = this.carret.filter(id => id !== p.id);
  }

  get totalCarret(): number {
    return this.carret.length;
  }

}
