import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  
  name = 'Piotr';

  testService() {
    console.log('test serwis');
  }

}
