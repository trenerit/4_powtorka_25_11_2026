import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-users',
  imports: [RouterLink],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users {

  protected tabUsers = [
    {id: 1, login: 'anowak', age: 30, boss: false},
    {id: 2, login: 'pkania', age: 50, boss: true},
    {id: 3, login: 'akowalski', age: 40, boss: false}
  ];

}
