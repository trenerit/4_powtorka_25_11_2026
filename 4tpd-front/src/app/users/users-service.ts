import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UsersService {

  tabUsers = [
    {id: 1, login: 'anowak', age: 30, boss: false},
    {id: 2, login: 'pkania', age: 50, boss: true},
    {id: 3, login: 'akowalski', age: 40, boss: false}
  ];
  
  name = 'Piotr';

  testService() {
    console.log('test serwis');
  }

}
