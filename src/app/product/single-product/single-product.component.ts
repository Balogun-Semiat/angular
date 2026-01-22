import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductType } from '../../utils/type.model';
import { products } from '../../utils';

@Component({
  selector: 'app-single-product',
  standalone: true,
  imports: [RouterLink,],
  templateUrl: './single-product.component.html',
  styleUrl: './single-product.component.css'
})
export class SingleProductComponent {
  route: ActivatedRoute = inject(ActivatedRoute);
  product = products;
  singleProduct!: ProductType;

  constructor(){
    this.route.params.subscribe((queryParams)=>{
      this.product.filter((product)=>{
          if(product.id == queryParams['id']){
            this.singleProduct = product;
          }
      })
    })
  }
}
