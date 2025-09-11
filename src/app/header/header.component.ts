import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product';
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  menuType: string = 'default';
  sellerName: string = ''; // Seller data to be shown using local storage data
  userName: string = '';
  searchSuggestionValues: Product[] | undefined;
  cartItem: number = 0;

  constructor(private router: Router, private product: ProductService) { }

  ngOnInit(): void {
    //to check if the page is for seller or not so that we can remove 
    //searchbar and customize the navbar according to seller
    this.router.events.subscribe((val: any) => { //provide the value like URL on routing
      if (val.url) {
        if (localStorage.getItem('seller') && val.url.includes('seller')) {
          this.menuType = 'seller'
          //Seller data fetch from local storage
          if (localStorage.getItem('seller')) {
            let data = localStorage.getItem('seller');
            let sellerData = data && JSON.parse(data)[0];
            this.sellerName = sellerData.name;
          }
        }
        else if (localStorage.getItem('user')) {
          this.menuType = 'user';
          let data = localStorage.getItem('user');
          let userData = data && JSON.parse(data)[0];
          this.userName = userData.name || '';
        }
        else {
          this.menuType = 'default';
        }
      }

      this.cartItem;
    });

    // Show the Cart amount by fetching data from Local Storage
    let cartDetails = localStorage.getItem('localCart');
    if(cartDetails){
      this.cartItem = JSON.parse(cartDetails).length;
    }
    this.product.cartQuantity.subscribe((res)=>{
      this.cartItem = res.length;
    })
  }

  //logout Code
  onLogout() {
    localStorage.removeItem('seller');
    this.router.navigate(['/']);
  }
  //Search Suggestion
  searchOptions(event: Event) {
    // console.log("Event is" + event);
    if (event) {
      const query = event.target as HTMLInputElement;
      this.product.searchSuggestions(query.value).subscribe((res) => {
        if (res.length > 5) {
          res.length = 5; //Show only 5 suggestion
        }
        this.searchSuggestionValues = res;
      })
    }
  }
  removeSuggestion() {
    this.searchSuggestionValues = undefined;
  }
  //Saerch Button
  searchsubmit(val: string) {
    this.router.navigate([`search/${val}`]);
  }
  //Ridirect to product details after clicking on Suggestion of Search result
  redirectToProduct(id: number) {
    this.router.navigate([`details/${id}`]); //redirect to product details Component 
  }
  //User Logout
  userLogout() {
    localStorage.removeItem('user');
    this.router.navigate(['/user-auth']);
  }
}
