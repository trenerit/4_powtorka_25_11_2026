import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UsersService } from './users-service';

@Component({
  selector: 'app-users',
  imports: [RouterLink],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users {

  // constructor(protected usersService: UsersService) {
  //   this.usersService.testService();
  //   console.log(this.usersService.name);
  // }

  protected usersService = inject(UsersService);

  protected tabUsers = this.usersService.tabUsers;

  ngOnInit() {
    this.usersService.testService();
    console.log(this.usersService.name);
  }

}  
