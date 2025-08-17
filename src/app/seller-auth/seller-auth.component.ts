import { Component, OnInit } from '@angular/core';
import { SellerService } from '../services/seller.service';
import { Seller } from '../models/seller.model';
import { Router } from '@angular/router';
@Component({
  selector: 'app-seller-auth',
  templateUrl: './seller-auth.component.html',
  styleUrls: ['./seller-auth.component.css']
})
export class SellerAuthComponent implements OnInit {
  loginError:string=""
  constructor(private seller: SellerService, private router: Router) { }
  showLogin=false;
  ngOnInit(): void {
    this.seller.reloaadSeller(); //To work the page after signin the seller and refresh
  }
  signup(data: Seller) {
    this.seller.sellerSignup(data);
  }
  login(data: Seller) {
    this.seller.sellerLogin(data);
    if(this.seller.isLoginError){
      this.loginError = "BSDK ID Password Dekh Ke Dal";
    }
  }
  openLogin(){
    this.showLogin = true;
  }
  openSignup(){
    this.showLogin = false;
  }
  // ngOnDestroy(){    //testing 
  //   localStorage.removeItem('seller');
  // }
}

