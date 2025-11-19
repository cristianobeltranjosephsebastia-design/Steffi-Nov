import { Component } from '@angular/core';
import { retry } from 'rxjs';

@Component({
  selector: 'app-temperatura',
  standalone: false,
  templateUrl: './temperatura.html',
  styleUrl: './temperatura.css',
})
export class Temperatura {
  Tempt?: number;
  Rango: string =' ';

  Categorizar(){
    if (this.Tempt === undefined || this.Tempt === null){
      this.Rango = 'none';
      return;
    }
    if (this.Tempt < 15){
      this.Rango = 'Frio';
    }
    else if (this.Tempt >=15 && this.Tempt <= 30){
      this.Rango ='Templado';
    }
    else {
      this.Rango = 'Caliente';
    }
  }
} 
