import { Component, signal, resource } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-taller4',
  templateUrl: './taller4.html',
})

export class Taller4 {
  titulo = 'Taller 4 - Resource API';

  producto = resource({
    loader: async () => {
      
        const response = await fetch('http://34.28.193.24:8080/producto');      
        return await response.json();

    },
  });
}