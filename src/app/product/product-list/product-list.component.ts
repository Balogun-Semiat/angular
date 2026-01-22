import { NgFor, SlicePipe } from '@angular/common';
import { Component } from '@angular/core';
import { products } from '../../utils';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [NgFor, SlicePipe, RouterLink],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {
products = products;

ngOnInit(){
  console.log(this.products)
}
}
