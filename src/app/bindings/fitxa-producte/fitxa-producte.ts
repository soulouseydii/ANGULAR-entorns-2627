import { Component, Input } from '@angular/core';
import { ProducteLab } from '../producte-lab';

@Component({
  selector: 'app-fitxa-producte',
  imports: [],
  templateUrl: './fitxa-producte.html',
  styleUrl: './fitxa-producte.css',
})

export class FitxaProducte {
  // fitxa-producte -> es fill, només printará UN producte 
  // DECLAREM INPUT I OUTPUT
  @Input() producte !: ProducteLab;
  @Input() enCarret = false;


 getteEstoc(p: ProducteLab): boolean{
    return this.producte.estoc > 0;
  }

  getclassesFitxa (): string{
    const classes = ['fitxa'];
    if (this.producte.preu > 500) classes.push('destacat');
    if (this.producte.preu < 50) classes.push('oferta');
    if (this.producte.estoc === 0) classes.push ('esgotat');
    return classes.join(' ');
  }

  get imatgeSegura (): string {
    return this.producte.imatgeUrl || 'https://placehold.co/300x180?text=Sense+imatge';
  }

  get urlFitxa (): string {
    return `/producte/${this.producte.id}`;
  }

  



}
