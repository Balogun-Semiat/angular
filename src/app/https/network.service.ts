import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NetworkService {

  constructor() { }

  private appUrl = 'https://fakestoreapi.com/products';
  public http = inject(HttpClient);

  getProducts(){
    return this.http.get(this.appUrl);
  }

  createProduct(data: any){
      return this.http.post(this.appUrl, data)
  }

  deleteProduct(postId: number){
    console.log(postId);
    let res = this.http.delete(`${this.appUrl}/${postId}`);
    this.getProducts();
    return res;
  }
}
