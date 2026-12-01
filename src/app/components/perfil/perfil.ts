import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface User {
  id: number;
  name: string;
  email: string;
}

@Component({
  selector: 'app-perfil',
  imports: [RouterLink],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css',
})

export class Perfil {
  userMap = new Map<number, User>([
    [1, {id: 1, name: 'Anna', email: 'anna@example.com'}],
    [2, {id: 1, name: 'Bob', email: 'bob@example.com'}]
  ]);


  // Convertir map en un array per poder iterar amb @for
  usersArray = Array.from(this.userMap.values());

}
