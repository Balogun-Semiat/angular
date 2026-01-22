import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UsersType } from '../signup/type.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  router = inject(Router);
  loginObj= {
    email: '',
    password: ''
  }

  users: UsersType[] = [];

  ngOnInit(){
    // this.users = JSON.parse(localStorage.getItem('users') || '[]');
    let localUserString = localStorage.getItem('users');
    if (localUserString) {
      this.users = JSON.parse(localUserString);
    }
  }

  handleLogin(){
    let user = this.users.find((user: UsersType)=>{
      return user.email === this.loginObj.email 
    })

    if (!user) {
      return alert('user not found, please create an account');
    }

    if (user && user.password === this.loginObj.password) {
      let savedDAta = { email: user.email, fullName: user.fullName };
      localStorage.setItem('currentUser', JSON.stringify(savedDAta));
      alert('Logged in successfully!');
      this.router.navigate(['/']);
    } else {
      alert('Invalid email or password');
    }
  }
}
