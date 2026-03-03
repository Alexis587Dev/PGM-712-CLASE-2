import { Component, signal } from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-avatar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './avatar.html',
  styleUrl: './avatar.css',
})
export class AvatarComponent {
  nombre: string = "";
  newNombre: string = "";
  
  colorFondo = signal<string>('#3498db');
  tamano = signal<number>(100);
  tieneLentes = signal<boolean>(false);
  tipoExpresion = signal<number>(1);

  estaGirando = signal<boolean>(false);
  
  cambiarTamano(event: Event){
    const input = event.target as HTMLInputElement;
    this.tamano.set(parseInt(input.value));
  }

  cambiarColor(event: Event){
    const input = event.target as HTMLInputElement;
    this.colorFondo.set(input.value);
  }

  toggleLentes(){
    this.tieneLentes.update(flag => !flag);
  }

  toggleGirar(){
    this.estaGirando.update(flag => !flag);
  }

  setExpresion(tipo: number){
    this.tipoExpresion.set(tipo);
  }

  cambiarNombre(newNombre: string): void{
    this.nombre = newNombre.trim();
  }

  borrarNombre(): void{
    this.nombre = "";
  }
}
