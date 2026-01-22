import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UsersType } from './type.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {
  signUpObj: UsersType = {
    fullName: '',
    email: '',
    password: '',
    confirm_password: '',
  };

  saveToStorage(newUser: UsersType, existingUser?: UsersType[]){
    const users: UsersType[] = existingUser ? [...existingUser] : [];
    users.push(newUser);

    console.log(users, "users");
    localStorage.setItem('users', JSON.stringify(users));
  }

  handleSubmitForm(){
    if(this.signUpObj.password === this.signUpObj.confirm_password){
      // this.saveToStorage(this.signUpObj);
      // this.signUpObj = {
      //   fullName: '',
      //   email: '',
      //   password: '',
      //   confirm_password: '',
      // }

      const isLocalData = localStorage.getItem('users');
      const users: UsersType[] = isLocalData ? JSON.parse(isLocalData) : [];

      // check if user exists
      const userExists = users?.some((users:UsersType)=>{
        return users.email === this.signUpObj.email;
      })

      // If user exists, show an alert, otherwise save the new user
      if(userExists){
        alert('User already exists');
      } else {
        this.saveToStorage(this.signUpObj, users);
        this.signUpObj = {
          fullName: '',
          email: '',
          password: '',
          confirm_password: '',
        }
        alert('Account created successfully!');
      }
    } else {
      alert('Passwords do not match');
    }
    } 
  }

