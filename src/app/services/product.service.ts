import { HttpClient } from '@angular/common/http';
import { EventEmitter, Injectable } from '@angular/core';
import { Product } from '../models/product';
import { BehaviorSubject } from 'rxjs';
import { Cart } from '../models/cart';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  productAddMessage = new BehaviorSubject<boolean>(false);
  deleteMessage = new BehaviorSubject<boolean>(false);
  cartQuantity = new EventEmitter<Product[] | []>();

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
  productList() {
    return this.http.get<Product[]>('http://localhost:3000/products')
  }
  deleteItem(data: number) {
    return this.http.delete(`http://localhost:3000/products/${data}`)
  }
  //To populate the product in the form when clicked on edit
  populateProduct(data: string) {
    return this.http.get<Product>(`http://localhost:3000/products/${data}`)
  }
  updateProduct(product: Product) {
    return this.http.put<Product>(`http://localhost:3000/products/${product.id}`, product);
  }
  //Popular Product to show in Home page (_limt works as how much product you want to show)
  popularProductsFetch() {
    return this.http.get<Product[]>(`http://localhost:3000/products/?_limit=6`);
  }
  //Classy product that come under Popular product
  trendyProductFetch() {
    return this.http.get<Product[]>(`http://localhost:3000/products/?_limit=6`);
  }
  //Search option sugestions
  searchSuggestions(query: string) {
    return this.http.get<Product[]>(`http://localhost:3000/products/?q=${query}`);
  }
  //Search result to be shown in search-page
  searchResult(query: string | null) {
    return this.http.get<Product[]>(`http://localhost:3000/products/?q=${query}`);
  }
  //Product for Product details page
  fetchProductDetails(id: string | null) {
    return this.http.get<Product>(`http://localhost:3000/products/${id}`);
  }
  //Save the data in local Storage if user not signedin
  localAddtoCart(data: Product) {
    let cartData = [];
    let storageCheck = localStorage.getItem('localCart');
    if (!storageCheck) { //If localCart not presenet in Local Storage
      localStorage.setItem('localCart', JSON.stringify([data]));
    }
    else { // If localCart is already there in Local Storage
      cartData = JSON.parse(storageCheck); //Convert the data from Json to to JS object
      cartData.push(data);
      localStorage.setItem('localCart', JSON.stringify(cartData));
    }
    this.cartQuantity.emit(cartData); //updated cart value
  }

  //Remove from cart
  removeFromCart(productId: number) {
    let cartData = [];
    let items = localStorage.getItem('localCart');
    if (items) {
      let itemData = JSON.parse(items);
      itemData = itemData.filter((item: Product) => item.id != productId); //Filter data not matching with product id
      localStorage.setItem('localCart', JSON.stringify(itemData)); // Set the data in local after removing the matched data
      this.cartQuantity.emit(itemData); //updated cart valuev
    }
  }

  // addto cart for logged in user
  addToCart(data: Cart) {
    return this.http.post(`http://localhost:3000/cart`, data);
  }

  // Get cart item for user what he has saved in DB
  getCartList(userId:number){
    return this.http.get<Product[]>(`http://localhost:3000/cart?${userId}`,
       {observe:'response'}).subscribe((res)=>{
        if(res){
          console.log(res);
        }
       })
  }
}
