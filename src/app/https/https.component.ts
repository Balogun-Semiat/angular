import { NgFor } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-https',
  standalone: true,
  imports: [NgFor],
  templateUrl: './https.component.html',
  styleUrl: './https.component.css'
})
export class HttpsComponent {
  http = inject(HttpClient);

  products: any = [];

  ngOnInit(){
    this.http.get('https://fakestoreapi.com/products').subscribe(data => {
      this.products = data;
      console.log(this.products);
    }, 
    (error)=>{
      console.log('Error:', error);
    }
  )
  }
}
