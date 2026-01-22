import { NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import {FormsModule} from '@angular/forms'
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [FormsModule, NgIf, RouterLink ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  router = inject(Router)
  name1: string = "this is a default value";
  name: string = "two way data binding";
  user:string = 'Teslim'

  handleKeyUp1(){
    console.log(this.name1);
  }
  handleKeyUp(){
    console.log(this.name);
  }
  handleNavigate(){
    this.router.navigate(['/'])
  }
  
  authUser:any = localStorage.getItem('currentUser');
  ngOnInit(){
    this.authUser = this.authUser ? JSON.parse(this.authUser) : '';
    console.log(this.authUser, 'authuser')
  }

  handleLogOut(){
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }
}
