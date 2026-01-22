import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { AboutComponent } from './about/about.component';
import { Section2Component } from './(landing-page)/section2/section2.component';
import { MissionComponent } from './(landing-page)/mission/mission.component';
import { Section4Component } from './(landing-page)/section4/section4.component';
import { Section5Component } from './section5/section5.component';
import { Section6Component } from './section6/section6.component';
import { TodolistComponent } from './todolist/todolist.component';
import { ChildComponent } from './child/child.component';
import { ProductListComponent } from './product/product-list/product-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, 
    FooterComponent, AboutComponent, 
    Section2Component, MissionComponent, 
    Section4Component, Section5Component, 
    Section6Component, TodolistComponent,
    ChildComponent],
    
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title: string = 'first-angular-class';
  name: string = "Semiat";
  isDisabled: boolean = true;
  isDanger: boolean = true;
  message: string = '';
  msg: string = '';
  todo: string = 'This is the default text'; 
  messageFromChild = ''

  handleAddToCart(){
    this.message = "Item has been added to cart"
  }

  handleKeyUp(event: KeyboardEvent){
    console.log(event)

    if(event.key === "Enter"){
      const targ = event.target as HTMLInputElement;
      this.msg = targ.value;
    }
  }

  handleToDo(){
    // const targ = event.target as HTMLInputElement;
      this.todo = "he is a boy"
    console.log(this.todo)
  }
  
  receiveData(data:string){
    this.messageFromChild = data
  }
}

