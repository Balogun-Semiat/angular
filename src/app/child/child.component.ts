import { Component, Input,  Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent {
  @Input() childMessage?: string
  @Input() secondMessage?: string;

  @Output() messageEvent = new EventEmitter<string>();

  ngOnInit(){
    this.sendData()
  }

  sendData() {
    this.messageEvent.emit(`Hello from your child`);
  }
}
