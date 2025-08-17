import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Product } from '../models/product';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  productAddMessage = new BehaviorSubject<boolean>(false);
  deleteMessage = new BehaviorSubject<boolean>(false);
  constructor(private http: HttpClient) { }
  //POST API for add product
  addProduct(data: Product) {
    return this.http.post('http://localhost:3000/products'
      , data,
      { observe: 'response' }
    ).subscribe((res) => {
      if (res) {
        this.productAddMessage.next(true);
      }
    })
  }
  //GET API for addProduct to show the producucts in product list
  productList(){
    return this.http.get<Product[]>('http://localhost:3000/products')
  }
  deleteItem(data:number){
    return this.http.delete(`http://localhost:3000/products/${data}`)
  }
}
