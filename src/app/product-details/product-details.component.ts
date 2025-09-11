import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../models/product';
import { Cart } from '../models/cart';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit {
  requestedProduct: Product | undefined;
  productCount:number=1;
  showRemoveCart:boolean = false;

  constructor(private activatedRoute:ActivatedRoute,
    private product:ProductService) { }

  ngOnInit(): void {
    let productId = this.activatedRoute.snapshot.paramMap.get('id');
    this.product.fetchProductDetails(productId).subscribe((res)=>{
      this.requestedProduct = res;
    })
    //to show remove cart
    let cartData = localStorage.getItem('localCart');
    if(productId && cartData){
      let items = JSON.parse(cartData);
      //filter returns product whose id is same as the entered id
      items = items.filter((res:Product)=>productId === (res.id).toString());
      if(items.length){ // check if anyitem matched or not and if matched then show remove instead of Add
        this.showRemoveCart = true;
      }
      else{ //if id not matched means this item is not in localstorage. show add instead of Remove
        this.showRemoveCart= false;
      }
    }
  }

  quantity(value:string){
    if(this.productCount < 20 && value==='plus'){
      this.productCount+=1;
    }
    if(this.productCount > 1 && value==='min'){
      this.productCount-=1;
    }
  }
  //Add to Cart
  addToCart(){
    if(this.requestedProduct){ //if product visble successfully without any API error
      this.requestedProduct.quantity = this.productCount; //set modified quantity
      if(localStorage.getItem('user')){ // If user signed up then save the data in DB
        let user = localStorage.getItem('user');
        let x = user && JSON.parse(user);
        let userId = x[0].id // storing one value of user as it's array so it is storing in o index
        let cartData : Cart = { //storing the details in JSON format
          ...this.requestedProduct, // ... is spread operator here it store the key value pair of reqProd
          userId,     // cart data store details of reqProd along with userId if user logged in
          productId : this.requestedProduct.id
        }
        delete cartData.id;
        this.product.addToCart(cartData).subscribe((res)=>{
          console.log(res);
        });
      }
      else{ // Else save the data in Local Storage
        this.product.localAddtoCart(this.requestedProduct);
        this.showRemoveCart = true;
      }
    }
  }

  // Remove from Cart
  removeToCart(id:number){
    this.product.removeFromCart(id);
    this.showRemoveCart= false;
  }
}
