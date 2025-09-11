import { Component, OnInit } from '@angular/core';
import { User } from '../models/user';
import { Login } from '../models/login';
import { UserService } from '../services/user.service';
import { Cart } from '../models/cart';
import { Product } from '../models/product';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-user-auth',
  templateUrl: './user-auth.component.html',
  styleUrls: ['./user-auth.component.css']
})
export class UserAuthComponent implements OnInit {
  showLogin: boolean = false
  inValidDetailsCheck: string = '';

  constructor(private user: UserService, 
    private product: ProductService
  ) { }
  ngOnInit(): void {
    this.user.onReload();
  }

  userSignUp(data: User) {
    this.user.userSignup(data);
  }
  userLogin(data: Login) {
    this.user.userLogin(data);
    this.user.invalidDetails.subscribe((res) => {
      if (res) {
        this.inValidDetailsCheck = 'Please Enter Valid user Details';
        setTimeout(() => (this.inValidDetailsCheck = ''), 3000);
      }
      else {
        this.localCartToRemoteCart(); // If user deatils fetched successfully then add the local details to DB
      }
    })
  }

  openLogin() {
    this.showLogin = true;
  }
  openSignup() {
    this.showLogin = false;
  }

  //after user login local storage cart details will go to DB
  localCartToRemoteCart() {
    let data = localStorage.getItem('localCart');
    let user = localStorage.getItem('user');
    let userId = user && JSON.parse(user).id;
    if (data) {
      let localCartItems:Product[] = JSON.parse(data);
      localCartItems.forEach((items:Product, index: number)=>{
        let cartData: Cart = {
        ...items, //spread operator
        userId , // userId:items.id
        productId: items.id
      }
      delete cartData.id;
      setTimeout(()=> {
        this.product.addToCart(cartData).subscribe((res)=>{  //push the local cart details to DB.
        if(res){
          console.log(res);
        }
        });
        if(localCartItems.length === index+1 ){
          localStorage.removeItem('localCart');
        }
      } ,2000)
      })
    }
    this.product.getCartList(userId); // To update the cart number after adding to cart (user logged in)
  }
}
