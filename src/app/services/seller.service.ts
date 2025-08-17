import { EventEmitter, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Seller } from '../models/seller.model';
import { BehaviorSubject } from 'rxjs';
import { Route, Router } from '@angular/router';
import { Login } from '../models/login';
@Injectable({
  providedIn: 'root'
})
export class SellerService {
  isSellerLoggedIn = new BehaviorSubject<boolean>(false);
  isLoginError = new EventEmitter<boolean>(false);
  constructor(private http: HttpClient, private router: Router) { }
  //Seller SignUp
  sellerSignup(data: Seller) {
    return this.http.post('http://localhost:3000/Seller',
      data,
      { observe: 'response' }
    ).subscribe((res) => {
      this.isSellerLoggedIn.next(true);
      this.router.navigate(['seller-home']);
      localStorage.setItem('seller', JSON.stringify(res.body)); // store the seller signin data to show the page after refresh
    });
  }
  //works fine after refresh
  reloaadSeller() {
    if(localStorage.getItem('seller')) {
      this.isSellerLoggedIn.next(true);
      this.router.navigate(['seller-home']);
    }
  }
  //Seller login
  sellerLogin(data: Login) {
    this.http.get(`http://localhost:3000/Seller?email=${data.email}&password=${data.password}`,
      {observe:'response'}
    ).subscribe((res:any)=>{
      if(res && res.body && res.body.length){
        localStorage.setItem('seller', JSON.stringify(res.body)); // store the seller login data to show the page after refresh
        this.router.navigate(['seller-home']);
      }
      else{
        alert("Bhag BSDK Daru nhi milega");
        this.isLoginError.emit(true);
      }
    })
  }
}
